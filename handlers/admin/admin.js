const isAdmin = require("../../middlewares/isAdmin");

module.exports = (bot) => {
  bot.command("admin", isAdmin, async (ctx) => {
    await ctx.reply(
      `سلام ${ctx.from.first_name} 👋
لیست دستورات قابل استفاده‌ی ادمین‌ها👤

ارسال پیام همگانی📢
/broadcast

تغییر موقعیت کاربر👨‍💻
/userstate

ساخت دستور ربات🤖
/createRule

حذف دستور ربات🤖
/deleteRule

ادیت دستور ربات🤖
/editRule

نشون دادن کاربران👤
/showUsers

نشون دادن فایل‌های ذخیره شده
/showDocument

حذف کردن فایل‌ها
/deleteDocument

برای ذخیره‌ی فایلی فقط کافیه اون رو به صورت فایل بفرستی. بعدش یه لینک بهت ارسال میشه. هرکسی که اون لینک رو داشته باشه می‌تونه به فایل دسترسی پیدا کنه
`,
    );
  });
};
