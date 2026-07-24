/**
 * AI Crypto Wallet - Configuration
 * 
 * ⚠️ SECURITY WARNING: This is a DEMO/LEARNING application.
 * Never use real API keys or store real cryptocurrency in this wallet.
 * For production, you MUST use a backend server to handle API keys securely.
 */

const CONFIG = {
    // PHP Backend API (API keys stored securely on server)
    api: {
        endpoint: 'api.php', // Local PHP endpoint
        model: 'Qwen/Qwen3.5-397B-A17B'
    },

    // Simulated Crypto Prices (USD)
    // In production, fetch from a real price API like CoinGecko or CoinMarketCap
    prices: {
        BTC: 67500.00,
        ETH: 3450.00,
        USDT: 1.00
    },

    // Simulated Wallet Addresses
    addresses: {
        BTC: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
        ETH: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        USDT: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb'
    },

    // Network Fees (simulated)
    fees: {
        BTC: 0.0001,  // BTC
        ETH: 0.002,   // ETH
        USDT: 5.00    // USD equivalent
    },

    // App Settings
    settings: {
        currency: 'USD',
        theme: 'dark'
    }
};

// Load settings from localStorage
function loadSettings() {
    const savedSettings = localStorage.getItem('cryptoWalletSettings');
    if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        CONFIG.settings = { ...CONFIG.settings, ...parsed };
    }

    const savedApiConfig = localStorage.getItem('cryptoWalletApiConfig');
    if (savedApiConfig) {
        const parsed = JSON.parse(savedApiConfig);
        CONFIG.api = { ...CONFIG.api, ...parsed };
    }
}

// Save settings to localStorage
function saveSettingsToStorage() {
    localStorage.setItem('cryptoWalletSettings', JSON.stringify(CONFIG.settings));
    localStorage.setItem('cryptoWalletApiConfig', JSON.stringify(CONFIG.api));
}

// Initialize settings on load
loadSettings();
