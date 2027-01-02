<?php

declare(strict_types=1);

// JSON response
header('Content-Type: application/json; charset=utf-8');

// Allow your Vercel frontend only
$allowedOrigin = 'https://mypersenonalwebsite.vercel.app';
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if ($origin === $allowedOrigin) {
    header("Access-Control-Allow-Origin: $allowedOrigin");
}

header('Vary: Origin');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle browser preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// JSON response function
function respond(int $status, array $data): void
{
    http_response_code($status);

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
    );

    exit;
}

// Accept POST requests only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, [
        'success' => false,
        'message' => 'Method not allowed.'
    ]);
}

// Read JSON request
$data = json_decode(file_get_contents('php://input'), true);

if (!is_array($data)) {
    respond(400, [
        'success' => false,
        'message' => 'Invalid request data.'
    ]);
}

// Get submitted values
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$subject = trim($data['subject'] ?? '');
$message = trim($data['message'] ?? '');

// Validate required fields
if (
    $name === '' ||
    $email === '' ||
    $subject === '' ||
    $message === ''
) {
    respond(422, [
        'success' => false,
        'message' => 'Please fill in all fields.'
    ]);
}

// Validate lengths and email
if (
    strlen($name) > 100 ||
    strlen($email) > 255 ||
    strlen($subject) > 200 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    respond(422, [
        'success' => false,
        'message' => 'Please check your information and try again.'
    ]);
}

try {

    // Connect to Neon PostgreSQL
    $pdo = require __DIR__ . '/../config/database.php';

    // Save contact message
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

    // Log complete technical error for Render
    error_log(
        'CONTACT API ERROR: ' .
        get_class($e) . ': ' .
        $e->getMessage()
    );

    // Log underlying database error, if available
    if ($e->getPrevious() !== null) {
        error_log(
            'DATABASE ERROR: ' .
            get_class($e->getPrevious()) . ': ' .
            $e->getPrevious()->getMessage()
        );
    }

    // Return a safe message to the frontend
    respond(500, [
        'success' => false,
        'message' => 'Unable to save your message. Please try again later.'
    ]);
}
