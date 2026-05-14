import { Telegraf, Markup } from 'telegraf';

// Your Telegram Bot Token
const token = '8385356001:AAFc9Off6Nuh_-hBqR9wraGB1AsIEjzPrrs';
const bot = new Telegraf(token);

// TODO: Replace this with your actual deployed web app URL or an ngrok/localtunnel link for local testing.
// Note: Telegram requires Web Apps to be served over HTTPS.
const webAppUrl = 'https://test-telegram-web-app-sandy.vercel.app';

bot.start((ctx) => {
    ctx.reply(
        'Welcome to your Premium Mini App! 🚀\n\nClick the button below or the inline button to open it.',
        Markup.inlineKeyboard([
            Markup.button.webApp('Open Mini App 🌌', webAppUrl)
        ])
    );
});

bot.command('menu', (ctx) => {
    ctx.reply(
        'Launch from keyboard menu:',
        Markup.keyboard([
            Markup.button.webApp('Launch App 🚀', webAppUrl)
        ]).resize()
    );
});

bot.launch().then(() => {
    console.log('Bot is running and listening for commands!');
    console.log('Send /start to your bot in Telegram to see the Web App button.');
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
