console.log("Bot ready");

const { Telegraf } = require("telegraf");
require("dotenv").config();

// قراءة التوكن من .env
const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// أمر /start
bot.start((ctx) => {
  ctx.reply("مرحباً بك في متجر Tecova 👋\nاكتب /shop لعرض المنتجات.");
});

// أمر /shop
bot.command("shop", (ctx) => {
  ctx.reply("🛒 متجر Tecova\n\nهذه هي المنتجات المتاحة:\n- منتج 1\n- منتج 2\n- منتج 3");
});

// تشغيل البوت
bot.launch();
