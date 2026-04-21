<?php
/**
 * HELPER FUNCTIONS
 * Fungsi-fungsi yang sering digunakan
 */

// Sanitize output (Anti-XSS)
function e($str) {
    return htmlspecialchars($str ?? '', ENT_QUOTES, 'UTF-8');
}

// Get & increment visitor count from file
function getVisitorCount() {
    $file = __DIR__ . '/../data/counter.txt';
    
    // Create data directory if not exists
    $dir = dirname($file);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    
    // Create file if not exists
    if (!file_exists($file)) {
        file_put_contents($file, '0');
    }
    
    // Read, increment, and write back with file locking
    $fp = fopen($file, 'r+');
    if (!$fp) return 0;
    
    flock($fp, LOCK_EX);
    $count = (int) fgets($fp);
    $count++;
    fseek($fp, 0);
    ftruncate($fp, 0);
    fwrite($fp, $count);
    flock($fp, LOCK_UN);
    fclose($fp);
    
    return $count;
}

// Format number with thousand separator
function formatNumber($num) {
    return number_format($num, 0, ',', '.');
}

// Check if request is AJAX
function isAjax() {
    return !empty($_SERVER['HTTP_X_REQUESTED_WITH']) && 
           strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
}

// Send JSON response
function jsonResponse($data, $status = 200) {
    header('Content-Type: application/json');
    http_response_code($status);
    echo json_encode($data);
    exit;
}