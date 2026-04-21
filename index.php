<?php
require_once __DIR__ . '/../functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');

$errors = [];
if (strlen($name) < 2) $errors[] = 'Nama minimal 2 karakter';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email tidak valid';
if (strlen($message) < 10) $errors[] = 'Pesan minimal 10 karakter';

if (!empty($errors)) {
    jsonResponse(['success' => false, 'errors' => $errors], 400);
}

// Send email (mungkin tidak bekerja di localhost)
$to = 'ibnusabilulrosad240905@gmail.com';
$headers = "From: {$email}\r\nReply-To: {$email}\r\nX-Mailer: PHP/" . phpversion();
@mail($to, $subject ?: 'Pesan dari Portofolio - ' . $name, $message, $headers);

jsonResponse(['success' => true, 'message' => 'Pesan berhasil dikirim! 🎉']);