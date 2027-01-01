<?php

declare(strict_types=1);

$pdo = require __DIR__ . '/config/database.php';

$sql = "
CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sender_name VARCHAR(100) NOT NULL,
    sender_email VARCHAR(255) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
";

$pdo->exec($sql);

echo "SUCCESS: contact_messages table created!\n";
