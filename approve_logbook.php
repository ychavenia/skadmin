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

    $logbookId = $_POST['logbook_id'] ?? null;
    if (!$logbookId) {
        throw new Exception('Missing logbook ID.');
    }

    // Fetch logbook + user data
    $stmt = $conn->prepare("
        SELECT l.log_date, l.purpose, l.reference_number,
               u.first_name, u.surname,
               a.email
        FROM logbook l
        JOIN users u ON l.user_id = u.id
        JOIN auth a ON a.user_id = u.id
        WHERE l.id = ?
    ");
    $stmt->bind_param("i", $logbookId);
    $stmt->execute();
    $result = $stmt->get_result();
    $entry = $result->fetch_assoc();

    if (!$entry) {
        throw new Exception('Logbook entry not found.');
    }

    // Update logbook status
    $update = $conn->prepare("UPDATE logbook SET status = 'Approved' WHERE id = ?");
    $update->bind_param("i", $logbookId);
    $update->execute();

    $fullName = $entry['first_name'] . ' ' . $entry['surname'];
    $email = $entry['email'];
    $logDate = date("F j, Y", strtotime($entry['log_date']));
    $purpose = $entry['purpose'];
    $reference = $entry['reference_number'];

    // Generate Certificate DOCX
    $templatePath = realpath(__DIR__ . '/../templates/coa.docx');
    if (!file_exists($templatePath)) {
        throw new Exception('Certificate template not found at: ' . $templatePath);
    }

    $outputDocx = __DIR__ . "/coa_filled_$logbookId.docx";
    $outputPdf = __DIR__ . "/coa_filled_$logbookId.pdf";

    $templateProcessor = new \PhpOffice\PhpWord\TemplateProcessor($templatePath);
    $templateProcessor->setValue('fullname', htmlspecialchars($fullName));
    $templateProcessor->setValue('log_date', htmlspecialchars($logDate));
    $templateProcessor->setValue('purpose', htmlspecialchars($purpose));
    $templateProcessor->setValue('reference_number', htmlspecialchars($reference));
    $templateProcessor->saveAs($outputDocx);

    // Convert DOCX to PDF using LibreOffice
    $soffice = '"C:\\Program Files\\LibreOffice\\program\\soffice.exe"';
    $cmd = "$soffice --headless --convert-to pdf --outdir \"" . __DIR__ . "\" \"$outputDocx\"";
    exec($cmd, $cmdOutput, $cmdStatus);

    if (!file_exists($outputPdf)) {
        throw new Exception('PDF conversion failed. CMD Output: ' . implode("\n", $cmdOutput));
    }

    // Send Email
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'jessaguay9@gmail.com';
    $mail->Password   = 'fpsy szbc vixq qlwp'; // App password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('jessaguay9@gmail.com', 'Municipal Youth Office');
    $mail->addAddress($email, $fullName);
    $mail->addAttachment($outputPdf, 'Certificate_of_Appearance.pdf');

    $mail->isHTML(true);
    $mail->Subject = 'Certificate of Appearance';
    $mail->Body = "
        Hello <strong>$fullName</strong>,<br><br>
        Please find attached your Certificate of Appearance issued on <strong>$logDate</strong> for the purpose of <em>$purpose</em>.<br><br>
        Reference No.: <strong>$reference</strong><br><br>
        <b>– PPSK. Benhur Deveza</b>
    ";

    $mail->send();

    // Cleanup
    if (file_exists($outputDocx)) unlink($outputDocx);
    if (file_exists($outputPdf)) unlink($outputPdf);

    echo json_encode(['success' => true, 'message' => 'Certificate sent successfully!']);

} catch (Exception $e) {
    // Prevent HTML error output
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
