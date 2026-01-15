<?php
require '../db_connect.php';
header('Content-Type: application/json');

$sql = "SELECT id, recipient, location_barangay, message, status FROM message WHERE recipient = 'UNISAN SK FED' ORDER BY created_at DESC";
$result = $conn->query($sql);

$messages = [];
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $messages[] = $row;
    }
}

echo json_encode(['status' => 'success', 'messages' => $messages]);
$conn->close();
?>
