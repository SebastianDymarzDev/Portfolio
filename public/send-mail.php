<?php
// Empfängt die Nachricht aus dem Kontaktformular und schickt sie per Mail weiter.

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

const RECIPIENT = 'info@sebastian-dymarz.de';
const SENDER = 'info@sebastian-dymarz.de'; // muss zur eigenen Domain gehören

function respond(int $status, bool $ok): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, false);
}

$data = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($data)) {
    respond(400, false);
}

// Honeypot: Menschen sehen das Feld nicht, Bots füllen es aus.
if (!empty($data['website'])) {
    respond(200, true);
}

$name = trim((string) ($data['name'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$message = trim((string) ($data['message'] ?? ''));
$privacy = ($data['privacy'] ?? false) === true;

if (
    $name === '' || mb_strlen($name) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $message === '' || mb_strlen($message) > 5000 ||
    !$privacy
) {
    respond(422, false);
}

// Zeilenumbrüche aus Kopfzeilen entfernen (Schutz vor Header-Injection).
$name = str_replace(["\r", "\n"], ' ', $name);

$subject = '=?UTF-8?B?' . base64_encode('Portfolio-Kontakt von ' . $name) . '?=';
$body = "Name: $name\nE-Mail: $email\n\n$message\n";
$headers = implode("\r\n", [
    'From: Portfolio <' . SENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = mail(RECIPIENT, $subject, $body, $headers, '-f' . SENDER);
respond($sent ? 200 : 500, $sent);