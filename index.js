const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  throw new Error('BOT_TOKEN is missing');
}

const bot = new TelegramBot(BOT_TOKEN, {
  polling: true
});

// HAMX official assets
const DESIGN_IMAGE =
  'https://raw.githubusercontent.com/HannibalSaim/HAMX_Mining_/main/pAZovFMUINYLO3ITcH0W66Nhx6rDGALwZba3CPZxXNJPp__Pl-EsN3rslqkxmqA_RUPMQbQyH_XwQEnS1O4zabKle2rex4L1mtx9iVg2iB7uew9L1pxiGZOTwpSEIOFa5RXwsHAHrVjEOae1AKdNe-rLChHry0zw5Sr7G7_RCbpfF74_4sc8pwF140Mmj2Im.jpeg';

// GitHub Pages - new account
const APP_URL =
  'https://hannibalsaim.github.io/HAMX_Mining_/';

const COMMUNITY = {
  telegram: 'https://t.me/HAMX_Mining_Official',
  x: 'https://x.com/HAMX_Mining',
  instagram: 'https://www.instagram.com/hamxmining2026?lqvp=MXEzMm5nNTN2MnVncg==',
  youtube: 'https://www.youtube.com/@HANNIBALSAIM',
  facebook: 'https://www.facebook.com/share/1een2j5Sf6/'
};

const mainMenu = {
  inline_keyboard: [
    [
      {
        text: '🚀 OPEN HAMX MINING',
        web_app: { url: APP_URL }
      }
    ],
    [
      { text: '⛏ MINING', web_app: { url: APP_URL } },
      { text: '🎁 TASKS', web_app: { url: APP_URL } }
    ],
    [
      { text: '💰 BALANCE', web_app: { url: APP_URL } },
      { text: '💎 REWARDS', web_app: { url: APP_URL } }
    ],
    [
      { text: '👛 CONNECT WALLET', web_app: { url: APP_URL } }
    ],
    [
      { text: '🌐 COMMUNITY', callback_data: 'community' },
      { text: '❓ HELP', callback_data: 'help' }
    ]
  ]
};

const communityMenu = {
  inline_keyboard: [
    [{ text: 'TELEGRAM', url: COMMUNITY.telegram }],
    [{ text: 'FOLLOW ON X', url: COMMUNITY.x }],
    [{ text: 'INSTAGRAM', url: COMMUNITY.instagram }],
    [{ text: 'YOUTUBE', url: COMMUNITY.youtube }],
    [{ text: 'FACEBOOK', url: COMMUNITY.facebook }],
    [{ text: '⬅ BACK TO MENU', callback_data: 'back' }]
  ]
};

const welcomeText =
  '🚀 <b>WELCOME TO HAMX MINING!</b>\n\n' +
  '⛏ Mine HAMX every 24 hours.\n' +
  '🎁 Complete tasks and earn 20 points each.\n' +
  '💰 Track your balance and rewards.\n' +
  '👛 Connect your TON wallet.\n' +
  '🌐 Join our official community.\n\n' +
  '<b>YOUR HAMX JOURNEY STARTS HERE!</b>';

async function sendWelcome(chatId) {
  await bot.sendPhoto(chatId, DESIGN_IMAGE, {
    caption: welcomeText,
    parse_mode: 'HTML',
    reply_markup: mainMenu
  });
}

bot.onText(/^\/start(?:@\w+)?(?:\s|$)/, async (msg) => {
  try {
    await sendWelcome(msg.chat.id);
  } catch (error) {
    console.log('Start error:', error.message);

    await bot.sendMessage(
      msg.chat.id,
      welcomeText,
      {
        parse_mode: 'HTML',
        reply_markup: mainMenu
      }
    );
  }
});

bot.onText(/^\/app(?:@\w+)?$/, async (msg) => {
  try {
    await sendWelcome(msg.chat.id);
  } catch (error) {
    await bot.sendMessage(
      msg.chat.id,
      welcomeText,
      {
        parse_mode: 'HTML',
        reply_markup: mainMenu
      }
    );
  }
});

bot.onText(/^\/community(?:@\w+)?$/, async (msg) => {
  await bot.sendMessage(
    msg.chat.id,
    '<b>HAMX OFFICIAL COMMUNITY</b>\n\nJoin our platforms:',
    {
      parse_mode: 'HTML',
      reply_markup: communityMenu
    }
  );
});

bot.onText(/^\/help(?:@\w+)?$/, async (msg) => {
  await bot.sendMessage(
    msg.chat.id,
    '<b>HAMX MINING - HELP CENTER</b>\n\n' +
    '/start - Open the main menu\n' +
    '/app - Open HAMX Mining\n' +
    '/community - Official social channels\n' +
    '/help - Help information\n\n' +
    'Never share your wallet recovery phrase or private keys.',
    { parse_mode: 'HTML' }
  );
});

bot.on('callback_query', async (query) => {
  try {
    const chatId = query.message.chat.id;

    if (query.data === 'community') {
      await bot.sendMessage(
        chatId,
        '<b>JOIN THE HAMX COMMUNITY</b>',
        {
          parse_mode: 'HTML',
          reply_markup: communityMenu
        }
      );
    }

    if (query.data === 'help') {
      await bot.sendMessage(
        chatId,
        '<b>HAMX HELP CENTER</b>\n\n' +
        'Open the mining app to explore its features.\n' +
        'Contact the official Telegram community for support.'
      );
    }

    if (query.data === 'back') {
      await sendWelcome(chatId);
    }

    await bot.answerCallbackQuery(query.id);

  } catch (error) {
    console.log('Button error:', error.message);
  }
});

bot.on('polling_error', (error) => {
  console.log('Polling error:', error.message);
});

console.log('HAMX Mining Bot is running!');