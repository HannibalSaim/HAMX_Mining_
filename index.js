
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  throw new Error('BOT_TOKEN is missing');
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

const LOGO_URL = 'https://raw.githubusercontent.com/Saidmokraj/HAMX_Mining_/main/110df15c-311c-4749-9a8d-e1ed593264f6.jpeg';

bot.onText(/\/start/, async (msg) => {
  try {
    await bot.sendPhoto(
      msg.chat.id,
      LOGO_URL,
      {
        caption:
          '🚀 Welcome to HAMX Mining!\n\n' +
          '⛏ Mine HAMX coins every 24 hours.\n' +
          '🎁 Complete daily tasks and earn rewards.\n' +
          '💎 Join the HAMX community!\n\n' +
          'Your mining journey starts here!'
      }
    );
  } catch (error) {
    console.log(error.message);
  }
});

bot.on('polling_error', (error) => {
  console.log(error.message);
});

console.log('HAMX Mining Bot is running!');
