# WhatsApp Auto-Reply Bot

A simple WhatsApp auto-reply bot built with Node.js that automatically responds to messages based on predefined rules.

## Features

- Auto-reply to common greetings and messages
- Easy to customize reply rules
- QR code authentication for WhatsApp Web
- Session persistence using LocalAuth

## Installation

1. Make sure you have Node.js installed (version 14 or higher)

2. Install dependencies:
```bash
npm install
```

**Note:** If you encounter PowerShell execution policy errors, run this command in PowerShell first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then run `npm install` again.

## Usage

1. Start the bot:
```bash
npm start
```

2. A QR code will be displayed in the terminal

3. Open WhatsApp on your phone:
   - Go to Settings → Linked Devices
   - Tap "Link a Device"
   - Scan the QR code displayed in your terminal

4. Once authenticated, the bot will be ready to auto-reply

## Auto-Reply Rules

The bot currently responds to:

- `hi` → "Hello! 👋"
- `hello` → "Hi there! How can I help you?"
- `hey` → "Hey! What's up?"
- `good morning` → "Good Morning! ☀️ Have a great day!"
- `good afternoon` → "Good Afternoon! 🌤️"
- `good evening` → "Good Evening! 🌙"
- `good night` → "Good Night! 😴 Sweet dreams!"
- `how are you` → "I'm doing great, thanks for asking! How about you?"
- `bye` → "Goodbye! Take care! 👋"
- `thank you` → "You're welcome! 😊"
- `thanks` → "No problem! Happy to help!"
- `help` → "I can help you with basic auto-replies. Try saying 'hi', 'hello', or 'good morning'!"

## Customizing Replies

To add or modify auto-reply rules, edit the `replies` object in `index.js`:

```javascript
const replies = {
    'your message': 'Your custom reply',
    'another message': 'Another custom reply'
};
```

## Notes

- The bot will remain authenticated until you log out from WhatsApp Web on your phone
- Session data is saved locally, so you don't need to scan QR code every time
- Make sure to keep the bot running to receive and reply to messages
