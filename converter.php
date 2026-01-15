<?php
// Full path to LibreOffice (adjust if needed)
$libreOfficePath = '"C:\\Program Files\\LibreOffice\\program\\soffice.exe"';

// Serve file download if requested
if (isset($_GET['file']) && file_exists(__DIR__ . '/' . $_GET['file'])) {
    $filepath = __DIR__ . '/' . $_GET['file'];
    header('Content-Description: File Transfer');
    header('Content-Type: application/octet-stream');
    header('Content-Disposition: attachment; filename="' . basename($filepath) . '"');
    header('Content-Length: ' . filesize($filepath));
    readfile($filepath);
    exit;
}

// Handle file upload and conversion
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $file = $_FILES['file'];
    $convertTo = $_POST['convert_to'];
    $outputDir = __DIR__;

    if ($file['error'] !== 0) {
        showSweetAlert('❌ Upload Error', 'There was a problem uploading your file.', 'error');
    }

    $filename = pathinfo($file['name'], PATHINFO_FILENAME);
    $tmpPath = $file['tmp_name'];
    $inputExt = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $outputFile = '';

    // Block invalid same-to-same conversion (pdf to pdf or docx to docx)
    if (($convertTo === 'pdf' && $inputExt === 'pdf') || ($convertTo === 'docx' && $inputExt === 'docx')) {
        showSweetAlert('❌ Invalid Conversion', "You cannot convert $inputExt to $inputExt. Please upload the correct file type.", 'error');
    }

    // Move uploaded file temporarily
    $tempInput = $outputDir . '/' . basename($file['name']);
    if (!move_uploaded_file($tmpPath, $tempInput)) {
        showSweetAlert('❌ Upload Error', 'Failed to move uploaded file.', 'error');
    }

    // Build conversion command
    if ($convertTo === 'pdf') {
        $outputFile = $outputDir . '/' . $filename . '.pdf';
        $command = "$libreOfficePath --headless --convert-to pdf --outdir \"$outputDir\" \"$tempInput\"";
    } elseif ($convertTo === 'docx') {
        $outputFile = $outputDir . '/' . $filename . '.docx';
        $command = "$libreOfficePath --headless --convert-to docx --outdir \"$outputDir\" \"$tempInput\"";
    } else {
        unlink($tempInput);
        showSweetAlert('❌ Invalid Type', 'Invalid conversion type selected.', 'error');
    }

    // Run LibreOffice command and capture output and return code
    exec($command . " 2>&1", $output, $returnVar);

    // Delete temp input file
    unlink($tempInput);

    if ($returnVar === 0 && file_exists($outputFile)) {
        // Successful conversion → Redirect to index.html with success
        header("Location: index.html?success=1&file=" . urlencode(basename($outputFile)));
        exit;
    } else {
        // Conversion failed → Show full command and output for debugging
        echo '<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Conversion Error</title>
            <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
            <style>body { font-family: monospace; background: #f0f0f0; padding: 20px; }</style>
        </head>
        <body>
        <h2>❌ Conversion Failed</h2>
        <h3>Executed Command:</h3>
        <pre>' . htmlspecialchars($command) . '</pre>

        <h3>LibreOffice Output:</h3>
        <pre>' . htmlspecialchars(implode("\n", $output)) . '</pre>

        <script>
        Swal.fire({
            icon: "error",
            title: "❌ Conversion Failed",
            html: "LibreOffice failed to convert the file.<br>See details below.",
            confirmButtonText: "OK"
        }).then(() => {
            window.location.href = "index.html";
        });
        </script>
        </body>
        </html>';
        exit;
    }
}

// SweetAlert helper function
function showSweetAlert($title, $text, $icon) {
    echo '<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>' . $title . '</title>
        <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    </head>
    <body>
    <script>
    Swal.fire({
        icon: "' . $icon . '",
        title: "' . $title . '",
        text: "' . $text . '",
        confirmButtonText: "OK"
    }).then(() => {
        window.location.href = "index.html";
    });
    </script>
    </body>
    </html>';
    exit;
}
?>
