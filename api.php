<?php
/**
 * AI Crypto Wallet - PHP API Proxy
 * 
 * This server securely handles API calls to ModelScope
 * so API keys are never exposed in frontend code.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Configuration - API credentials stored securely on server
$config = [
    'base_url' => 'https://api-inference.modelscope.ai/v1',
    'api_key' => 'ms-b55ae28a-ee00-476c-ab9e-79331908e158',
    'model' => 'Qwen/Qwen3.5-397B-A17B'
];

// Get JSON input
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON input']);
    exit();
}

// Validate required fields
if (!isset($input['action'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing action parameter']);
    exit();
}

$action = $input['action'];

// Handle different API actions
switch ($action) {
    case 'chat':
        callChatAPI($input, $config);
        break;
    
    case 'get_prices':
        getPrices();
        break;
    
    default:
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
        exit();
}

/**
 * Call ModelScope Chat Completion API
 */
function callChatAPI($input, $config) {
    $messages = $input['messages'] ?? [];
    $temperature = $input['temperature'] ?? 0.7;
    $max_tokens = $input['max_tokens'] ?? 1000;
    
    if (empty($messages)) {
        http_response_code(400);
        echo json_encode(['error' => 'Messages array is required']);
        exit();
    }
    
    // Prepare request to ModelScope
    $requestData = [
        'model' => $config['model'],
        'messages' => $messages,
        'temperature' => $temperature,
        'max_tokens' => $max_tokens
    ];
    
    // Initialize cURL
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $config['base_url'] . '/chat/completions');
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($requestData));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $config['api_key']
    ]);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 30);
    
    // Execute request
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $error = curl_error($ch);
    curl_close($ch);
    
    if ($error) {
        http_response_code(500);
        echo json_encode(['error' => 'API request failed: ' . $error]);
        exit();
    }
    
    // Return response from API
    http_response_code($httpCode);
    echo $response;
}

/**
 * Get simulated crypto prices
 */
function getPrices() {
    $prices = [
        'BTC' => 67500.00 + (rand(-500, 500)),
        'ETH' => 3450.00 + (rand(-50, 50)),
        'USDT' => 1.00
    ];
    
    echo json_encode([
        'success' => true,
        'prices' => $prices,
        'timestamp' => time()
    ]);
}
?>
