<?php
header('Content-Type: application/json');
require '../db_connect.php';

if (isset($_GET['id'])) {
    $id = intval($_GET['id']);

    $stmt = $conn->prepare("
        SELECT dr.id, 
               CONCAT(u.first_name, ' ', u.surname) AS full_name, 
               dr.document_type, 
               dr.other_document, 
               dr.description, 
               dr.date_needed, 
               dr.purpose
        FROM document_requests dr
        JOIN users u ON dr.user_id = u.id
        WHERE dr.id = ?
    ");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        echo json_encode(['status' => 'success', 'data' => $row]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Request not found.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid ID.']);
}
?>
