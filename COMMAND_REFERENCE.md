# 📖 مرجع كامل الأوامر و الأسئلة الشائعة

## 🤖 أوامر Telegram Bot

### /start
**الغرض:** بدء البوت
**الاستجابة:**
```
👋 مرحباً بك في بوت وسطاء العرب!

📋 الأوامر المتاحة:
/tickets - عرض العمليات الجديدة
/send - إرسال رسالة لعملية
/help - المساعدة
```

### /tickets
**الغرض:** عرض جميع العمليات المفتوحة
**الاستجابة:**
```
📊 العمليات المفتوحة حالياً:

🎫 التذكرة: #45821
📦 النوع: Minecraft Account
💰 السعر: 250 ريال
👤 الدور: بائع
─────────────
🎫 التذكرة: #52034
📦 النوع: Discord Account
💰 السعر: 150 ريال
👤 الدور: مشتري
```

### /send
**الغرض:** إرسال رسالة لعملية
**الخطوات:**
```
أنت: /send
↓
البوت: 🎫 أدخل رقم التذكرة:
↓
أنت: 45821
↓
البوت: 👤 اختر دورك:
        1️⃣ وسيط
        2️⃣ مشتري
        3️⃣ بائع
↓
أنت: 1
↓
البوت: 📝 اكتب رسالتك:
↓
أنت: تم التحقق من الطرف الآخر وتمام التمام
↓
البوت: ✅ تم إرسال الرسالة بنجاح للتذكرة #45821
```

### /help
**الغرض:** الحصول على المساعدة
**الاستجابة:**
```
📚 المساعدة:

/tickets - عرض جميع العمليات المفتوحة
/send - إرسال رسالة لعملية
/start - بدء البوت

💡 الاستخدام:
1. اكتب /tickets لرؤية العمليات
2. اكتب /send لإرسال رسالة
3. اتبع التعليمات
```

---

## 🖥️ أوامر Terminal / npm

### npm install
**المعنى:** تثبيت المكتبات
```bash
npm install
```
**الاستجابة:**
```
added 50 packages, audited 51 packages
```

### npm start
**المعنى:** تشغيل البوت
```bash
npm start
```
**الاستجابة:**
```
🚀 Telegram Bot started...
🤖 Telegram Bot Server running on port 3001
✅ Bot is connected and ready to receive messages
```

### npm run dev
**المعنى:** تشغيل البوت مع المراقبة (nodemon)
```bash
npm run dev
```
**الاستجابة:** نفس npm start + إعادة تشغيل تلقائية عند تغيير الملفات

---

## ❓ الأسئلة الشائعة

### س: البوت لا يرد على الرسائل. ماذا أفعل؟
**الحل:**
1. تأكد من تشغيل `npm start` في Terminal
2. تأكد من ظهور ✅ Bot is connected
3. أعد تشغيل الـ Terminal
4. تحقق من Token البوت صحيح

### س: "npm: command not found"
**الحل:**
1. ثبّت Node.js من https://nodejs.org
2. اختر LTS version
3. اتّبع خطوات التثبيت
4. أعد تشغيل Terminal
5. جرب `npm start` من جديد

### س: "Port 3001 is already in use"
**الحل:**
```bash
# ابحث عن العملية على Port 3001
netstat -ano | findstr :3001

# اقتل العملية (استبدل [PID])
taskkill /PID [PID] /F

# جرب npm start من جديد
npm start
```

### س: الرسائل لا تصل من الموقع للبوت
**الحل:**
1. تأكد من أن البوت يعمل (شوف Terminal)
2. افتح Developer Tools: F12
3. شوف الـ Console للأخطاء
4. تأكد من URL صحيح: `http://localhost:3001`

### س: الرسائل لا تصل من البوت للموقع
**الحل:**
1. تأكد من أن الموقع مفتوح
2. تأكد من أن الشات مفتوح
3. شوف الـ Network tab في Developer Tools
4. تحقق من الـ Polling يعمل

### س: كيف أغيّر Token البوت؟
**الحل:**
1. افتح `telegram-bot.js`
2. جد السطر: `const TELEGRAM_BOT_TOKEN = '...'`
3. استبدل الـ Token بالجديد
4. احفظ الملف
5. أعد تشغيل `npm start`

### س: كيف أشغّل البوت في الخلفية (بدون إغلاق Terminal)؟
**الحل (Windows):**
```bash
# شغّل في نافذة منفصلة
start cmd /k npm start

# أو استخدم
npm start &
```

### س: هل البيانات آمنة؟
**الجواب:**
- ✅ الرسائل محفوظة محلياً (localStorage)
- ✅ لا توجد بيانات حساسة في الـ requests
- ✅ الاتصال محلي (localhost)
- ✅ Token البوت لا يُعرض للعميل

### س: هل يمكن تشغيل البوت على سيرفر؟
**الجواب:**
نعم، لكن تحتاج:
1. سيرفر مع Node.js
2. استبدال localhost بـ IP السيرفر
3. تحديث الـ URL في app.js
4. فتح Port 3001 في الفايروول

---

## 🔍 التحقق من الأشياء

### هل البوت يعمل؟
```bash
# في Terminal شوف:
✅ Bot is connected and ready to receive messages

# إذا ما ظهرت = خطأ
```

### هل الموقع متصل بالبوت؟
```javascript
// في Developer Console (F12):
console.log('Checking connection...');

// اذهب لـ Network tab
// أرسل رسالة
// شوف الـ Request للـ localhost:3001
```

### هل الرسائل تصل؟
```bash
# في Terminal يطبع:
[Incoming message] ticket #45821 from telegram

# في Browser Console يطبع:
✅ رسالة أرسلت إلى Telegram
```

---

## 🚀 أفضل الممارسات

### ✅ افعل:
- شغّل البوت قبل فتح الموقع
- اترك Terminal مفتوح
- أعد تشغيل البوت إذا حصلت مشكلة
- استخدم أرقام تذاكر صحيحة
- تابع الـ console في Terminal

### ❌ لا تفعل:
- لا تُغلق Terminal أثناء الاستخدام
- لا تُشغّل npm start مرتين في نفس Port
- لا تُرسل رسائل طويلة جداً
- لا تستخدم أحرف خاصة غريبة
- لا تعدّل التوكن بدون سبب

---

## 📊 معلومات النظام

| العنصر | القيمة |
|-------|--------|
| Bot Token | ✅ معروف |
| Server Port | 3001 |
| Polling Interval | 1 ثانية |
| Storage | localStorage |
| Language | JavaScript/Node.js |
| Framework | Express.js |
| Bot Library | node-telegram-bot-api |

---

## 🎓 نصائح متقدمة

### لـ Developers:
```javascript
// تتبع الأخطاء
console.error('Error:', error);

// تتبع الرسائل
console.log('Message sent:', message);

// معرفة الـ Role
console.log('Current role:', currentOperation.role);
```

### في Terminal:
```bash
# مشاهدة الـ Logs
npm start

# مع التفاصيل
npm start -- --debug

# استخدام nodemon (تطوير)
npm run dev
```

---

## 📞 الدعم السريع

**مشكلة شائعة:**
```
❌ Cannot GET /api/telegram/updates
```

**الحل:**
```
✅ تأكد npm start يعمل
✅ تأكد ما في نوافذ أخرى تستخدم Port 3001
✅ أعد تشغيل البوت
```

---

## 📚 ملفات مهمة

```
d:\web\public\
├── telegram-bot.js    ← ملف البوت الرئيسي
├── app.js             ← الموقع (معدّل)
├── index.html         ← صفحة الموقع
├── package.json       ← المكتبات
└── INSTRUCTIONS_AR.txt ← التعليمات
```

---

**أي استفسار؟ الملفات كاملة وجاهزة! 🚀**
