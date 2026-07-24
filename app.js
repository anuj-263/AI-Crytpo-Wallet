/**
 * AI Crypto Wallet - Main Application Logic
 * 
 * ⚠️ DEMO/LEARNING APPLICATION ONLY
 * Do not use for real cryptocurrency transactions!
 */

// ============================================
// Wallet State Management
// ============================================

const walletState = {
    balances: {
        BTC: 0,
        ETH: 0,
        USDT: 0
    },
    transactions: [],
    currentPage: 'dashboard'
};

// Load wallet data from localStorage
function loadWalletData() {
    const savedBalances = localStorage.getItem('walletBalances');
    const savedTransactions = localStorage.getItem('walletTransactions');
    
    if (savedBalances) {
        walletState.balances = JSON.parse(savedBalances);
    } else {
        // Initialize with some demo balances
        walletState.balances = {
            BTC: 0.5432,
            ETH: 3.2145,
            USDT: 5000.00
        };
    }
    
    if (savedTransactions) {
        walletState.transactions = JSON.parse(savedTransactions);
    }
}

// Save wallet data to localStorage
function saveWalletData() {
    localStorage.setItem('walletBalances', JSON.stringify(walletState.balances));
    localStorage.setItem('walletTransactions', JSON.stringify(walletState.transactions));
}

// ============================================
// Navigation
// ============================================

function navigateTo(pageId) {
    // Update active page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    // Update nav menu
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
    
    walletState.currentPage = pageId;
    
    // Page-specific initialization
    if (pageId === 'receive') {
        updateQRCode();
        document.getElementById('walletAddress').value = CONFIG.addresses.BTC;
    } else if (pageId === 'send') {
        updateAvailableAmount();
    } else if (pageId === 'ai-suggestions') {
        updateMarketPrices();
        getAISuggestions();
    } else if (pageId === 'dashboard' || pageId === 'wallet') {
        updateUI();
    }
}

// Initialize navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        navigateTo(item.dataset.page);
    });
});

// ============================================
// UI Updates
// ============================================

function updateUI() {
    updateBalances();
    updateTransactions();
    updateTotalBalance();
}

function updateBalances() {
    const { BTC, ETH, USDT } = walletState.balances;
    const prices = CONFIG.prices;
    
    // Dashboard cards
    document.getElementById('btcBalance').textContent = `${BTC.toFixed(4)} BTC`;
    document.getElementById('btcValue').textContent = `$${(BTC * prices.BTC).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    document.getElementById('ethBalance').textContent = `${ETH.toFixed(4)} ETH`;
    document.getElementById('ethValue').textContent = `$${(ETH * prices.ETH).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    document.getElementById('usdtBalance').textContent = `${USDT.toFixed(2)} USDT`;
    document.getElementById('usdtValue').textContent = `$${USDT.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    // Wallet page
    document.getElementById('walletBtcBalance').textContent = BTC.toFixed(4);
    document.getElementById('walletBtcValue').textContent = `$${(BTC * prices.BTC).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    document.getElementById('walletEthBalance').textContent = ETH.toFixed(4);
    document.getElementById('walletEthValue').textContent = `$${(ETH * prices.ETH).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    document.getElementById('walletUsdtBalance').textContent = USDT.toFixed(2);
    document.getElementById('walletUsdtValue').textContent = `$${USDT.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function updateTotalBalance() {
    const { BTC, ETH, USDT } = walletState.balances;
    const prices = CONFIG.prices;
    
    const total = (BTC * prices.BTC) + (ETH * prices.ETH) + USDT;
    document.getElementById('totalBalance').textContent = `$${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function updateTransactions() {
    const container = document.getElementById('transactionsList');
    
    if (walletState.transactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <p>No transactions yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = walletState.transactions
        .slice(0, 10)
        .map(tx => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-icon ${tx.type === 'receive' ? 'receive' : 'send'}">
                        <i class="fas fa-${tx.type === 'receive' ? 'arrow-down' : 'arrow-up'}"></i>
                    </div>
                    <div class="transaction-details">
                        <span class="type">${tx.type === 'receive' ? 'Received' : 'Sent'} ${tx.asset}</span>
                        <span class="date">${new Date(tx.date).toLocaleDateString()} ${new Date(tx.date).toLocaleTimeString()}</span>
                    </div>
                </div>
                <div class="transaction-amount">
                    <span class="amount ${tx.type === 'receive' ? 'positive' : 'negative'}">
                        ${tx.type === 'receive' ? '+' : '-'}${tx.amount.toFixed(tx.asset === 'USDT' ? 2 : 4)} ${tx.asset}
                    </span>
                    <span class="value">$${tx.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
            </div>
        `)
        .join('');
}

function updateMarketPrices() {
    // Add some randomness to simulate live prices
    const fluctuation = () => (Math.random() - 0.5) * 0.02;
    
    const btcPrice = CONFIG.prices.BTC * (1 + fluctuation());
    const ethPrice = CONFIG.prices.ETH * (1 + fluctuation());
    
    document.getElementById('btcPrice').textContent = `$${btcPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.getElementById('ethPrice').textContent = `$${ethPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    const btcChange = (fluctuation() * 100).toFixed(2);
    const ethChange = (fluctuation() * 100).toFixed(2);
    
    document.getElementById('btcChange').textContent = `${btcChange >= 0 ? '+' : ''}${btcChange}%`;
    document.getElementById('btcChange').className = `change ${btcChange >= 0 ? 'positive' : 'negative'}`;
    
    document.getElementById('ethChange').textContent = `${ethChange >= 0 ? '+' : ''}${ethChange}%`;
    document.getElementById('ethChange').className = `change ${ethChange >= 0 ? 'positive' : 'negative'}`;
}

// ============================================
// Send Functionality
// ============================================

function updateAvailableAmount() {
    const asset = document.getElementById('sendAsset').value;
    const balance = walletState.balances[asset];
    document.getElementById('availableAmount').textContent = `Available: ${balance.toFixed(asset === 'USDT' ? 2 : 4)} ${asset}`;
    
    // Update network fee
    const fee = CONFIG.fees[asset];
    const feeText = asset === 'USDT' ? `$${fee}` : `${fee} ${asset}`;
    document.getElementById('networkFee').textContent = feeText;
}

function setMaxAmount() {
    const asset = document.getElementById('sendAsset').value;
    const balance = walletState.balances[asset];
    const fee = CONFIG.fees[asset];
    
    let maxAmount = asset === 'USDT' ? balance - fee : Math.max(0, balance - fee);
    document.getElementById('sendAmount').value = maxAmount.toFixed(asset === 'USDT' ? 2 : 4);
}

document.getElementById('sendAsset').addEventListener('change', updateAvailableAmount);

document.getElementById('sendForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const asset = document.getElementById('sendAsset').value;
    const address = document.getElementById('sendAddress').value;
    const amount = parseFloat(document.getElementById('sendAmount').value);
    
    // Validate
    if (amount > walletState.balances[asset]) {
        showToast('Insufficient balance!', 'error');
        return;
    }
    
    if (!address || address.length < 10) {
        showToast('Invalid address!', 'error');
        return;
    }
    
    // Process transaction
    const fee = CONFIG.fees[asset];
    const totalDeduction = asset === 'USDT' ? amount + fee : amount + fee;
    
    if (totalDeduction > walletState.balances[asset]) {
        showToast('Insufficient balance including fees!', 'error');
        return;
    }
    
    // Update balance
    walletState.balances[asset] -= totalDeduction;
    
    // Add transaction
    walletState.transactions.unshift({
        type: 'send',
        asset,
        amount,
        fee,
        address,
        usdValue: amount * (asset === 'USDT' ? 1 : CONFIG.prices[asset]),
        date: new Date().toISOString(),
        status: 'completed'
    });
    
    saveWalletData();
    updateUI();
    
    showToast(`Successfully sent ${amount} ${asset}!`);
    
    // Reset form
    e.target.reset();
    updateAvailableAmount();
    
    // Navigate to dashboard
    setTimeout(() => navigateTo('dashboard'), 1500);
});

// ============================================
// Receive Functionality
// ============================================

function updateQRCode() {
    const asset = document.getElementById('receiveAsset').value;
    const address = CONFIG.addresses[asset];
    
    document.getElementById('walletAddress').value = address;
    document.getElementById('selectedAsset').textContent = asset;
    
    // Generate QR code
    const qrContainer = document.getElementById('qrCode');
    qrContainer.innerHTML = '';
    
    new QRCode(qrContainer, {
        text: address,
        width: 200,
        height: 200,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

function copyAddress() {
    const addressInput = document.getElementById('walletAddress');
    addressInput.select();
    document.execCommand('copy');
    showToast('Address copied to clipboard!');
}

// ============================================
// Simulated Deposit
// ============================================

function simulateDeposit() {
    const assets = ['BTC', 'ETH', 'USDT'];
    const randomAsset = assets[Math.floor(Math.random() * assets.length)];
    const amounts = {
        BTC: 0.1 + Math.random() * 0.5,
        ETH: 0.5 + Math.random() * 2,
        USDT: 100 + Math.random() * 500
    };
    
    const amount = amounts[randomAsset];
    
    walletState.balances[randomAsset] += amount;
    
    walletState.transactions.unshift({
        type: 'receive',
        asset: randomAsset,
        amount,
        usdValue: amount * (randomAsset === 'USDT' ? 1 : CONFIG.prices[randomAsset]),
        date: new Date().toISOString(),
        status: 'completed',
        from: 'External Wallet'
    });
    
    saveWalletData();
    updateUI();
    
    showToast(`Received ${amount.toFixed(4)} ${randomAsset}!`);
}

// ============================================
// AI Integration (Qwen API)
// ============================================

async function callQwenAPI(prompt, systemPrompt = '') {
    const { endpoint, model } = CONFIG.api;
    
    // Build messages array
    const messages = [];
    if (systemPrompt) {
        messages.push({ role: 'system', content: systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });
    
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                action: 'chat',
                messages: messages,
                temperature: 0.7,
                max_tokens: 1000
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'API request failed');
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ============================================
// AI Trading Suggestions
// ============================================

async function getAISuggestions() {
    const container = document.getElementById('suggestionsContainer');
    container.innerHTML = `
        <div class="suggestion-card loading">
            <div class="skeleton"></div>
        </div>
    `;
    
    try {
        const prompt = `
            Current market data:
            - Bitcoin (BTC): $${CONFIG.prices.BTC.toLocaleString()}
            - Ethereum (ETH): $${CONFIG.prices.ETH.toLocaleString()}
            - USDT: $1.00
            
            My portfolio:
            - BTC: ${walletState.balances.BTC.toFixed(4)}
            - ETH: ${walletState.balances.ETH.toFixed(4)}
            - USDT: ${walletState.balances.USDT.toFixed(2)}
            
            Please provide:
            1. Brief market analysis (2-3 sentences)
            2. One specific trading suggestion (buy/sell/hold) for BTC or ETH
            3. Risk warning
            
            Format as concise bullet points.
        `;
        
        const systemPrompt = "You are a helpful crypto trading assistant. Provide educational information only, not financial advice. Always include risk warnings.";
        
        const suggestion = await callQwenAPI(prompt, systemPrompt);
        
        container.innerHTML = `
            <div class="suggestion-card">
                <h3><i class="fas fa-robot"></i> AI Analysis</h3>
                <div style="white-space: pre-wrap; line-height: 1.8;">${suggestion}</div>
                <div class="action">
                    <i class="fas fa-info-circle"></i> Educational purpose only - Not financial advice
                </div>
            </div>
        `;
        
        showToast('AI suggestions updated!');
    } catch (error) {
        container.innerHTML = `
            <div class="suggestion-card">
                <h3><i class="fas fa-exclamation-triangle"></i> Error</h3>
                <p>${error.message}</p>
                <p style="margin-top: 12px; color: var(--text-secondary);">
                    Please check your API key in Settings. Get your key from: 
                    <a href="https://modelscope.ai/" target="_blank" style="color: var(--accent-primary);">
                        ModelScope
                    </a>
                </p>
            </div>
        `;
        showToast('Failed to load AI suggestions', 'error');
    }
}

// ============================================
// AI Learning Content
// ============================================

async function getLearningContent() {
    const query = document.getElementById('learningQuery').value.trim();
    
    if (!query) {
        showToast('Please enter a question!', 'error');
        return;
    }
    
    await fetchLearningContent(query);
}

async function askAbout(topic) {
    const topics = {
        'blockchain': 'Explain blockchain technology in simple terms. How does it work and why is it secure?',
        'wallet-security': 'What are the best practices for keeping my crypto wallet secure? Explain private keys, seed phrases, and common scams to avoid.',
        'trading': 'What are the basic cryptocurrency trading strategies for beginners? Explain DCA, HODL, and risk management.',
        'defi': 'What is DeFi (Decentralized Finance)? How does it differ from traditional finance and what are the risks?'
    };
    
    await fetchLearningContent(topics[topic] || topic);
}

async function fetchLearningContent(query) {
    const container = document.getElementById('learningContent');
    container.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-spinner fa-spin"></i>
            <p>AI is generating content...</p>
        </div>
    `;
    
    try {
        const prompt = `
            I'm learning about cryptocurrency. Please explain: ${query}
            
            Provide:
            1. A clear, beginner-friendly explanation (3-4 paragraphs)
            2. Key points to remember (bullet list)
            3. Common mistakes or risks to avoid
            
            Use simple language and examples.
        `;
        
        const systemPrompt = "You are a friendly crypto education assistant. Explain concepts in simple, beginner-friendly terms without jargon. Always include safety warnings about scams and risks.";
        
        const content = await callQwenAPI(prompt, systemPrompt);
        
        // Parse and format the response
        const formattedContent = formatLearningContent(content);
        
        container.innerHTML = `
            <h3><i class="fas fa-lightbulb"></i> AI Learning Content</h3>
            ${formattedContent}
        `;
        
        showToast('Learning content loaded!');
    } catch (error) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <p>${error.message}</p>
                <p style="margin-top: 12px; color: var(--text-secondary);">
                    Please configure your API key in Settings first.
                </p>
            </div>
        `;
        showToast('Failed to load learning content', 'error');
    }
}

function formatLearningContent(content) {
    // Simple formatting - convert line breaks and basic markdown
    let formatted = content
        .replace(/\n\n+/g, '</p><p>')
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/^- (.+)$/gm, '<li>$1</li>')
        .replace(/(\d+)\. (.+)$/gm, '<li>$2</li>');
    
    // Wrap lists
    formatted = formatted.replace(/(<li>.+<\/li>)+/g, '<ul style="margin: 16px 0; padding-left: 24px;">$&</ul>');
    
    return `<div style="line-height: 1.8;">${formatted}</div>`;
}

// ============================================
// Settings
// ============================================

function loadSettingsToUI() {
    document.getElementById('modelSelect').value = CONFIG.api.model;
    document.getElementById('currencyDisplay').value = CONFIG.settings.currency;
    document.getElementById('themeSelect').value = CONFIG.settings.theme;
}

function saveSettings() {
    const model = document.getElementById('modelSelect').value.trim();
    const currency = document.getElementById('currencyDisplay').value;
    const theme = document.getElementById('themeSelect').value;

    if (model) CONFIG.api.model = model;
    CONFIG.settings.currency = currency;
    CONFIG.settings.theme = theme;

    saveSettingsToStorage();
    
    showToast('Settings saved successfully!');
    
    // Apply theme
    applyTheme(theme);
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.documentElement.style.setProperty('--bg-primary', '#ffffff');
        document.documentElement.style.setProperty('--bg-secondary', '#f6f8fa');
        document.documentElement.style.setProperty('--bg-tertiary', '#eaeef2');
        document.documentElement.style.setProperty('--border-color', '#d0d7de');
        document.documentElement.style.setProperty('--text-primary', '#1f2328');
        document.documentElement.style.setProperty('--text-secondary', '#656d76');
    } else {
        // Reset to dark theme defaults
        document.documentElement.style.setProperty('--bg-primary', '#0d1117');
        document.documentElement.style.setProperty('--bg-secondary', '#161b22');
        document.documentElement.style.setProperty('--bg-tertiary', '#21262d');
        document.documentElement.style.setProperty('--border-color', '#30363d');
        document.documentElement.style.setProperty('--text-primary', '#f0f6fc');
        document.documentElement.style.setProperty('--text-secondary', '#8b949e');
    }
}

// ============================================
// Toast Notifications
// ============================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const icon = toast.querySelector('i');
    
    toastMessage.textContent = message;
    icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// Modal
// ============================================

function showModal(content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

// Close modal on outside click
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
        closeModal();
    }
});

// ============================================
// Initialize App
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadWalletData();
    loadSettingsToUI();
    updateUI();
    navigateTo('dashboard');
    
    // Auto-refresh market prices every 30 seconds
    setInterval(updateMarketPrices, 30000);
    
    console.log('AI Crypto Wallet initialized');
    console.log('⚠️ This is a DEMO application. Do not use for real transactions!');
});

// Export for debugging
window.walletDebug = {
    state: walletState,
    config: CONFIG,
    reset: () => {
        localStorage.removeItem('walletBalances');
        localStorage.removeItem('walletTransactions');
        location.reload();
    }
};
