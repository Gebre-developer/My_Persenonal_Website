<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

$data = json_decode(file_get_contents('php://input'), true);

if (!is_array($data)) {
    respond(400, ['success' => false, 'message' => 'Invalid request data.']);
}

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$subject = trim($data['subject'] ?? '');
$message = trim($data['message'] ?? '');

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    respond(422, ['success' => false, 'message' => 'Please fill in all fields.']);
}

if (
    strlen($name) > 100 ||
    strlen($email) > 255 ||
    strlen($subject) > 200 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    respond(422, ['success' => false, 'message' => 'Please check your information and try again.']);
}

try {
    $pdo = require __DIR__ . '/../config/database.php';

    $sql = "
        INSERT INTO contact_messages
            (sender_name, sender_email, subject, message)
        VALUES
            (:name, :email, :subject, :message)
    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':subject' => $subject,
        ':message' => $message
    ]);

    respond(201, [
        'success' => true,
        'message' => 'Your message has been saved successfully.'
    ]);

} catch (Throwable $e) {
    error_log($e->getMessage());

    respond(500, [
        'success' => false,
        'message' => 'Unable to save your message. Please try again later.'
    ]);
}
