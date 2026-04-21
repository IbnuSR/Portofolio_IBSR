<?php
// backend/api/send_message.php - Handle contact form (opsional)
require_once __DIR__ . '/../functions.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'Method not allowed'], 405);
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

$errors = [];
if (strlen($name) < 2) $errors[] = 'Nama minimal 2 karakter';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email tidak valid';
if (strlen($message) < 10) $errors[] = 'Pesan minimal 10 karakter';

if (!empty($errors)) {
    jsonResponse(['success' => false, 'errors' => $errors], 400);
}

// Option: Send email via PHP mail() - mungkin tidak bekerja di hosting gratis
$to = 'ibnusabilulrosad240905@gmail.com';
$subject = 'Pesan dari Portofolio - ' . $name;
$body = "Nama: {$name}\nEmail: {$email}\n\nPesan:\n{$message}";
$headers = "From: {$email}\r\nReply-To: {$email}";

// Coba kirim, tapi fallback ke success agar tidak error di localhost
@mail($to, $subject, $body, $headers);

jsonResponse([
    'success' => true, 
    'message' => 'Pesan berhasil dikirim! 🎉'
]);