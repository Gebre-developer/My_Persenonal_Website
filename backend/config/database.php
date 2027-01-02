<?php

declare(strict_types=1);

use Dotenv\Dotenv;

// Load Composer dependencies
require_once __DIR__ . '/../vendor/autoload.php';

// Load .env file when available
$dotenv = Dotenv::createImmutable(dirname(__DIR__));
$dotenv->safeLoad();

// Read database settings
// Docker environment variables and .env are both supported.
$host = $_ENV['DB_HOST'] ?? $_SERVER['DB_HOST'] ?? getenv('DB_HOST') ?: '';
$port = $_ENV['DB_PORT'] ?? $_SERVER['DB_PORT'] ?? getenv('DB_PORT') ?: '5432';
$dbname = $_ENV['DB_NAME'] ?? $_SERVER['DB_NAME'] ?? getenv('DB_NAME') ?: '';
$username = $_ENV['DB_USER'] ?? $_SERVER['DB_USER'] ?? getenv('DB_USER') ?: '';
$password = $_ENV['DB_PASSWORD'] ?? $_SERVER['DB_PASSWORD'] ?? getenv('DB_PASSWORD') ?: '';
$sslmode = $_ENV['DB_SSLMODE'] ?? $_SERVER['DB_SSLMODE'] ?? getenv('DB_SSLMODE') ?: 'require';

// Check required settings
if (
    $host === '' ||
    $dbname === '' ||
    $username === '' ||
    $password === ''
) {
    throw new RuntimeException(
        'Database environment settings are incomplete.'
    );
}

// Create PostgreSQL connection
$dsn = "pgsql:host=$host;port=$port;dbname=$dbname;sslmode=$sslmode";

try {

    $pdo = new PDO($dsn, $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $pdo;

} catch (PDOException $e) {

    // Keep technical database details out of public responses
    error_log('DATABASE CONNECTION ERROR: ' . $e->getMessage());

    throw new RuntimeException(
        'Could not connect to the database.',
        0,
        $e
    );
}
