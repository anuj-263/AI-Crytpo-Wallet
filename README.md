# 🤖 AI Crypto Wallet - PHP Backend

Secure AI-powered cryptocurrency wallet with **PHP backend** to protect API keys.

> ⚠️ **SECURITY NOTICE**: API keys are now stored in `api.php` (server-side), NOT in frontend code!

## 🚀 Quick Start

### Requirements
- PHP 7.4 or higher
- Web server (Apache/Nginx) OR PHP built-in server
- Modern web browser

### Installation

**Option 1: PHP Built-in Server (Fastest)**
```bash
cd crypto-wallet
php -S localhost:8000
```
Then open: http://localhost:8000

**Option 2: XAMPP/WAMP**
1. Copy `crypto-wallet` folder to `htdocs` (XAMPP) or `www` (WAMP)
2. Start Apache
3. Open: http://localhost/crypto-wallet

### Configuration (Already Done!)

Your API credentials are already configured in `api.php`:
- **Base URL**: `https://api-inference.modelscope.ai/v1`
- **API Key**: `ms-b55ae28a-ee00-476c-ab9e-79331908e158`
- **Model**: `Qwen/Qwen3.5-397B-A17B`

## 📁 File Structure

```
crypto-wallet/
├── index.html      # Frontend UI
├── styles.css      # Styling
├── config.js       # Frontend config (no API keys!)
├── app.js          # Frontend logic
├── api.php         # 🔒 Backend API (API keys here - KEEP SECURE!)
└── README.md       # This file
```

## 🎯 Features

### Wallet Functions
- ✅ Dashboard with live balances
- ✅ Send/Receive BTC, ETH, USDT
- ✅ Transaction history
- ✅ QR code generation

### AI Features (via PHP Backend)
- ✅ Trading suggestions from Qwen3.5
- ✅ Educational content
- ✅ Market analysis
- ✅ **API keys hidden from browser!**

## 🔒 Security

### What's Protected:
- ✅ API keys stored server-side in `api.php`
- ✅ Frontend cannot access credentials
- ✅ CORS enabled for local development

### Production Checklist:
- [ ] Move `api.php` outside web root
- [ ] Add authentication (login system)
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Log API usage
- [ ] Set up API key rotation

## 🛠️ Customization

### Change API Model
Edit `api.php` line 25:
```php
'model' => 'Qwen/Qwen3.5-397B-A17B'
```

### Change API Key
Edit `api.php` line 24:
```php
'api_key' => 'your-new-api-key'
```

### Add More Cryptos
Edit `config.js` and `app.js` to add new assets.

## 🐛 Troubleshooting

**"API request failed"**
- Check if PHP server is running
- Verify API key in `api.php` is valid
- Check browser console for errors

**CORS errors**
- Use PHP built-in server or configure Apache/Nginx
- The `api.php` includes CORS headers

**Model not responding**
- Verify ModelScope account is active
- Check API quota/limits on modelscope.ai

## 📊 Debug Mode

Open browser console:
```javascript
// View wallet state
walletDebug.state

// Reset wallet
walletDebug.reset()
```

## ⚠️ Important Warnings

1. **NEVER share `api.php`** - Contains your API key
2. **This is still a DEMO wallet** - Don't store real crypto
3. **For production**: Add authentication, HTTPS, and proper security

## 📄 License

MIT License - Educational use

## 🔗 Links

- [ModelScope](https://modelscope.ai/)
- [Qwen Models](https://modelscope.ai/models)
- [PHP Documentation](https://www.php.net/docs.php)

---

**Created with ❤️ using Qwen3.5-397B-A17B**
