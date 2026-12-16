
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.BOT_TOKEN;

if (!BOT_TOKEN) {
  throw new Error('BOT_TOKEN is missing');
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    'Welcome to HAMX Mining! 🚀\n\nYour mining journey starts here.'
  );
});

bot.on('polling_error', (error) => {
  console.log(error.message);
});

console.log('HAMX Mining Bot is running!');
