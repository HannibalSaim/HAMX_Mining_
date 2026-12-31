const crypto = require('crypto');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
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

  if (!Number.isFinite(authDate) ||
      authDate > now + 30 ||
      now - authDate > MAX_AUTH_AGE_SECONDS) {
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
    first_name: user.first_name || ''
  };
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
      error('Server configuration missing: TELEGRAM_BOT_TOKEN');
      return res.json(
        { ok: false, error: 'Server configuration is incomplete.' },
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
      return res.json({ ok: false, error: 'Missing Telegram initData.' }, 401);
    }

    const telegramUser = verifyTelegramInitData(initData, BOT_TOKEN);

    if (!telegramUser) {
      return res.json(
        { ok: false, error: 'Telegram authentication failed or initData expired.' },
        401
      );
    }

    log(`Telegram authentication successful for user ${telegramUser.id}`);

    return res.json({
      ok: true,
      authenticated: true,
      telegramUserId: telegramUser.id,
      withdrawal: {
        enabled: false,
        message: 'Withdrawals are not enabled until wallet ownership, on-chain eligibility, treasury controls and replay protection are implemented.'
      }
    }, 200);

  } catch (e) {
    error(e && e.message ? e.message : String(e));
    return res.json({ ok: false, error: 'Internal server error.' }, 500);
  }
};