<?php
require '../db_connect.php';
header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);

if (!isset($input['id'])) {
    echo json_encode(['status' => 'error', 'message' => 'No message ID provided.']);
    exit;
}

$id = intval($input['id']);

$stmt = $conn->prepare("UPDATE message SET status = 'read' WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(['status' => 'success']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Failed to mark as read.']);
}

$stmt->close();
$conn->close();
?>
