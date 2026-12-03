const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Initialize WhatsApp client for cloud deployment
const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: './.wwebjs_auth'
    }),
    puppeteer: {
        headless: 'new',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--disable-gpu',
            '--single-process',
            '--disable-extensions'
        ]
    },
    authTimeoutMs: 0
});

// Generate QR code for authentication
client.on('qr', (qr) => {
    console.log('QR Code received. Scan it with WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Client ready
client.on('ready', () => {
    console.log('Client is ready!');
});

// Auto-reply logic
client.on('message', async (message) => {
    const messageBody = message.body.toLowerCase().trim();
    
    // Auto-reply rules
    const replies = {
        'hi': 'Hello! 👋',
        'hello': 'Hi there! How can I help you?',
        'mk': 'Im studying ! Dont disturb me?',
        'good morning': 'Good Morning! ☀️ Have a great day!',
        'Good morning': 'Good morning!',
        'gm': 'Good Morning! ☀️ Have a great day!',
        'good night': 'Good Night! 😴 ',
         'Good night': 'Good Night! 😴 ',
          'gn': 'Good Night! 😴 ',
        'how are you': 'I\'m doing great, thanks for asking! How about you?',
        'bye': 'Goodbye! Take care! 👋',
        'thank you': 'You\'re welcome! 😊',
        'thanks': 'No problem! Happy to help!',
        'help': 'I can help you with basic auto-replies. Try saying "hi", "hello", or "good morning"!',
        'price': 'Here are our sample prices:\n\n📦 Basic Package: $10\n📦 Standard Package: $25\n📦 Premium Package: $50\n\nContact us for custom pricing!',
        'availability': 'Here are our available dates:\n\n📅 December 2026:\n- Dec 10: Available\n- Dec 15: Available\n- Dec 20: Available\n\n📅 January 2027:\n- Jan 5: Available\n- Jan 12: Available\n- Jan 18: Available\n\nBook your slot now!'
    };

    // Check if message matches any reply rule
    if (replies[messageBody]) {
        await message.reply(replies[messageBody]);
        console.log(`Replied to: ${messageBody} -> ${replies[messageBody]}`);
    }
});

// Initialize client
client.initialize();
