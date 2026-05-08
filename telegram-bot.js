/**
 * Telegram Bot Server for Mediation Platform
 * Requires: Node.js with express and node-telegram-bot-api
 * Run: node telegram-bot.js
 */

const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const app = express();

// Your Telegram Bot Token
const TELEGRAM_BOT_TOKEN = '8642040576:AAG5WcUG1_D_c-n_USYBkfMpKmMVo-JWIug';
const bot = new TelegramBot(TELEGRAM_BOT_TOKEN, { polling: true });

// Store active chats and operations
const activeSessions = {}; // userId -> { state, ticketNumber, role }
const botUpdates = {}; // Store updates to send to web app

app.use(express.json());

// API endpoint to get bot updates for web app
app.get('/api/telegram/updates', (req, res) => {
  res.json(botUpdates);
});

// API endpoint to send message from web app to Telegram
app.post('/api/telegram/send', (req, res) => {
  const { ticketNumber, role, message, userId } = req.body;
  
  if (!ticketNumber || !role || !message || !userId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Send to Telegram chat if user is in this chat
  const userSession = Object.values(activeSessions).find(s => s.userId === userId);
  if (userSession) {
    bot.sendMessage(userId, `📨 رسالة جديدة في التذكرة #${ticketNumber}\n👤 من: ${role === 'mediator' ? 'الوسيط' : role === 'seller' ? 'البائع' : 'المشتري'}\n💬 ${message}`);
  }
  
  res.json({ success: true });
});

// Handle /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  activeSessions[chatId] = { userId: chatId, state: 'main', ticketNumber: null, role: null };
  
  bot.sendMessage(chatId, `👋 مرحباً بك في بوت وسطاء العرب!\n\n📋 الأوامر المتاحة:\n/tickets - عرض العمليات الجديدة\n/send - إرسال رسالة لعملية\n/help - المساعدة`);
});

// Handle /tickets command
bot.onText(/\/tickets/, async (msg) => {
  const chatId = msg.chat.id;
  activeSessions[chatId] = { ...activeSessions[chatId], state: 'viewing_tickets' };
  
  try {
    // Fetch operations from localStorage (will be updated by web app)
    const operations = JSON.parse(localStorage.getItem('operations') || '[]');
    const openOps = operations.filter(op => op.status === 'open');
    
    if (openOps.length === 0) {
      bot.sendMessage(chatId, '📭 لا توجد عمليات مفتوحة حالياً');
      return;
    }
    
    let message = '📊 العمليات المفتوحة حالياً:\n\n';
    openOps.forEach(op => {
      message += `🎫 التذكرة: #${op.ticketNumber}\n`;
      message += `📦 النوع: ${op.productType || op.title}\n`;
      message += `💰 السعر: ${op.amount || op.price} ريال\n`;
      message += `👤 الدور: ${op.role === 'seller' ? 'بائع' : 'مشتري'}\n`;
      message += `─────────────\n`;
    });
    
    bot.sendMessage(chatId, message);
  } catch (error) {
    bot.sendMessage(chatId, '❌ حدث خطأ في جلب العمليات');
  }
});

// Handle /send command
bot.onText(/\/send/, (msg) => {
  const chatId = msg.chat.id;
  activeSessions[chatId] = { ...activeSessions[chatId], state: 'send_asking_ticket' };
  
  bot.sendMessage(chatId, '🎫 أدخل رقم التذكرة:');
});

// Handle /help command
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, `📚 المساعدة:\n\n/tickets - عرض جميع العمليات المفتوحة\n/send - إرسال رسالة لعملية\n/start - بدء البوت\n\n💡 الاستخدام:\n1. اكتب /tickets لرؤية العمليات\n2. اكتب /send لإرسال رسالة\n3. اتبع التعليمات`);
});

// Handle messages
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  
  if (text && text.startsWith('/')) return; // Skip command messages
  
  const session = activeSessions[chatId] || { state: 'main' };
  
  switch (session.state) {
    case 'send_asking_ticket':
      // User entered ticket number
      activeSessions[chatId] = { ...session, ticketNumber: text, state: 'send_asking_role' };
      bot.sendMessage(chatId, '👤 اختر دورك:\n1️⃣ وسيط\n2️⃣ مشتري\n3️⃣ بائع');
      break;
    
    case 'send_asking_role':
      // User selected role
      let role;
      if (text === '1' || text === '1️⃣' || text.includes('وسيط')) role = 'mediator';
      else if (text === '2' || text === '2️⃣' || text.includes('مشتري')) role = 'buyer';
      else if (text === '3' || text === '3️⃣' || text.includes('بائع')) role = 'seller';
      
      if (!role) {
        bot.sendMessage(chatId, '❌ اختيار غير صحيح. اكتب 1 أو 2 أو 3');
        return;
      }
      
      activeSessions[chatId] = { ...session, role, state: 'send_asking_message' };
      bot.sendMessage(chatId, '📝 اكتب رسالتك:');
      break;
    
    case 'send_asking_message':
      // User entered message
      const ticket = session.ticketNumber;
      const userRole = session.role;
      
      // Send message to web app
      if (!botUpdates[ticket]) {
        botUpdates[ticket] = [];
      }
      
      botUpdates[ticket].push({
        sender: userRole,
        message: text,
        timestamp: new Date().toISOString(),
        from: 'telegram',
        userId: chatId
      });
      
      bot.sendMessage(chatId, `✅ تم إرسال الرسالة بنجاح للتذكرة #${ticket}`);
      activeSessions[chatId] = { ...session, state: 'main' };
      bot.sendMessage(chatId, `🔄 /tickets أو /send أو /help`);
      break;
    
    default:
      // Main state or unknown
      bot.sendMessage(chatId, 'اكتب /help للمساعدة أو /start للبدء');
  }
});

// Start Express server
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🤖 Telegram Bot Server running on port ${PORT}`);
  console.log(`✅ Bot is connected and ready to receive messages`);
});

// Polling for updates
bot.on('polling_error', (error) => {
  console.log(`Telegram Bot Error: ${error.code} - ${error.message}`);
});

console.log('🚀 Telegram Bot started...');
