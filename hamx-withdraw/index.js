
const crypto = require('crypto');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APPWRITE_ENDPOINT =
  (process.env.APPWRITE_ENDPOINT || 'https://fra.cloud.appwrite.io/v1').replace(/\/$/, '');
const APPWRITE_PROJECT_ID = process.env.APPWRITE_PROJECT_ID;
const APPWRITE_API_KEY = process.env.APPWRITE_API_KEY;
const DATABASE_ID =
  process.env.APPWRITE_DATABASE_ID || process.env.DATABASE_ID;
const USERS_TABLE_ID = process.env.USERS_TABLE_ID;

const MAX_AUTH_AGE_SECONDS = 60 * 60;

function verifyTelegramInitData(initData, botToken) {
  if (!initData || !botToken) return null;

  const params = new URLSearchParams(initData);
  const receivedHash = params.get('hash');
  if (!receivedHash) return null;

  params.delete('hash');

  const dataCheckString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(botToken)
    .digest();

  const calculatedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  const a = Buffer.from(calculatedHash, 'hex');
  const b = Buffer.from(receivedHash, 'hex');

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  const authDate = Number(params.get('auth_date'));
  const now = Math.floor(Date.now() / 1000);

  if (
    !Number.isFinite(authDate) ||
    authDate > now + 30 ||
    now - authDate > MAX_AUTH_AGE_SECONDS
  ) {
    return null;
  }

  let user;

  try {
    user = JSON.parse(params.get('user') || 'null');
  } catch {
    return null;
  }

  if (!user || !user.id) return null;

  return {
    id: String(user.id),
    first_name: user.first_name || '',
    last_name: user.last_name || '',
    username: user.username || ''
  };
}

function appwriteHeaders() {
  return {
    'Content-Type': 'application/json',
    'X-Appwrite-Project': APPWRITE_PROJECT_ID,
    'X-Appwrite-Key': APPWRITE_API_KEY
  };
}

async function findUser(telegramId) {
  const url = new URL(
    `${APPWRITE_ENDPOINT}/tablesdb/${DATABASE_ID}/tables/${USERS_TABLE_ID}/rows`
  );

  url.searchParams.append(
    'queries[]',
    `equal("telegram_id",["${telegramId}"])`
  );

  const response = await fetch(url, {
    method: 'GET',
    headers: appwriteHeaders()
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      `Appwrite user search failed (${response.status}): ${result.message || 'Unknown error'}`
    );
  }

  return result.rows || [];
}

async function saveTelegramUser(telegramUser) {
  const existingUsers = await findUser(telegramUser.id);

  const userData = {
    telegram_id: telegramUser.id,
    first_name: telegramUser.first_name,
    last_name: telegramUser.last_name,
    username: telegramUser.username
  };

  if (existingUsers.length > 0) {
    const existing = existingUsers[0];

    const response = await fetch(
      `${APPWRITE_ENDPOINT}/tablesdb/${DATABASE_ID}/tables/${USERS_TABLE_ID}/rows/${encodeURIComponent(existing.$id)}`,
      {
        method: 'PATCH',
        headers: appwriteHeaders(),
        body: JSON.stringify({ data: userData })
      }
    );

    const updated = await response.json();

    if (!response.ok) {
      throw new Error(
        `Appwrite user update failed (${response.status}): ${updated.message || 'Unknown error'}`
      );
    }

    return updated;
  }

  const response = await fetch(
    `${APPWRITE_ENDPOINT}/tablesdb/${DATABASE_ID}/tables/${USERS_TABLE_ID}/rows`,
    {
      method: 'POST',
      headers: appwriteHeaders(),
      body: JSON.stringify({
        rowId: `tg_${telegramUser.id}`,
        data: {
          ...userData,
          points: 0,
          joined_at: new Date().toISOString(),
          account_status: 'active'
        }
      })
    }
  );

  const created = await response.json();

  if (!response.ok) {
    throw new Error(
      `Appwrite user creation failed (${response.status}): ${created.message || 'Unknown error'}`
    );
  }

  return created;
}

module.exports = async ({ req, res, log, error }) => {
  try {
    if (req.method !== 'POST') {
      return res.json(
        { ok: false, error: 'Method not allowed. Use POST.' },
        405
      );
    }

    if (!BOT_TOKEN) {
      error('Missing TELEGRAM_BOT_TOKEN');
      return res.json(
        { ok: false, error: 'Server configuration is incomplete.' },
        503
      );
    }

    if (
      !APPWRITE_PROJECT_ID ||
      !APPWRITE_API_KEY ||
      !DATABASE_ID ||
      !USERS_TABLE_ID
    ) {
      error('Missing Appwrite environment variables');
      return res.json(
        { ok: false, error: 'Database configuration is incomplete.' },
        503
      );
    }

    let body = {};

    try {
      body = typeof req.body === 'string'
        ? JSON.parse(req.body || '{}')
        : (req.body || {});
    } catch {
      return res.json({ ok: false, error: 'Invalid JSON body.' }, 400);
    }

    const initData =
      body.initData || req.headers['x-telegram-init-data'];

    if (!initData) {
      return res.json(
        { ok: false, error: 'Missing Telegram initData.' },
        401
      );
    }

    const telegramUser = verifyTelegramInitData(
      initData,
      BOT_TOKEN
    );

    if (!telegramUser) {
      return res.json(
        {
          ok: false,
          error: 'Telegram authentication failed or initData expired.'
        },
        401
      );
    }

    const savedUser = await saveTelegramUser(telegramUser);

    log(`Telegram user saved in Appwrite: ${telegramUser.id}`);

    return res.json({
      ok: true,
      authenticated: true,
      telegramUserId: telegramUser.id,
      user: {
        id: telegramUser.id,
        first_name: telegramUser.first_name,
        last_name: telegramUser.last_name,
        username: telegramUser.username,
        databaseRowId: savedUser.$id
      },
      withdrawal: {
        enabled: false,
        message: 'Withdrawals remain disabled until wallet ownership, on-chain eligibility, treasury controls and replay protection are implemented.'
      }
    }, 200);

  } catch (e) {
    error(e && e.message ? e.message : String(e));

    return res.json(
      {
        ok: false,
        error: 'Unable to authenticate or save the user.'
      },
      500
    );
  }
};
