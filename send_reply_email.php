<?php
ob_start();  // Prevent unwanted output before JSON
header('Content-Type: application/json');

require_once '../db_connect.php';
require_once '../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';
require 'PHPMailer/Exception.php';

try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Invalid request method.');
    }

    $requestId = $_POST['id'] ?? null;
    $email = $_POST['email'] ?? null;
    $messageText = $_POST['message'] ?? '';

    if (!$requestId || !$email) {
        throw new Exception('Missing request ID or email.');
    }

    // ✅ Prepare Mailer
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'jessaguay9@gmail.com';
    $mail->Password   = 'wwuz nell swni cgoi'; // 
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('jessaguay9@gmail.com', 'SK Admin');
    $mail->addAddress($email);

    $mail->isHTML(true);
    $mail->Subject = 'Reply to your Document Request';
    $mail->Body    = nl2br(htmlspecialchars($messageText));

    // ✅ Optional Admin Attachment
    if (isset($_FILES['attachment']) && $_FILES['attachment']['error'] === 0) {
        $mail->addAttachment($_FILES['attachment']['tmp_name'], $_FILES['attachment']['name']);
    }

    $mail->send();

    echo json_encode(['success' => true, 'message' => 'Reply sent to user successfully.']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mailer Error: ' . $e->getMessage()]);
}
?>
