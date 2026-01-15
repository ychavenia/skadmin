<?php
require '../db_connect.php';
header('Content-Type: application/json');

$sql = "
    SELECT 
        dr.id, 
        CONCAT(u.first_name, ' ', u.surname) AS full_name, 
        dr.document_type, 
        dr.other_document, 
        dr.description,
        dr.date_needed, 
        dr.purpose, 
        dr.created_at
    FROM document_requests dr
    INNER JOIN users u ON dr.user_id = u.id
    ORDER BY dr.created_at DESC
";

$result = $conn->query($sql);

$requests = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $requests[] = [
            'id' => $row['id'],
            'full_name' => $row['full_name'],
            'document_type' => $row['document_type'] === 'Others' ? $row['other_document'] : $row['document_type'],
            'description' => $row['description'],
            'date_needed' => $row['date_needed'],
            'purpose' => $row['purpose'],
            'created_at' => $row['created_at']
        ];
    }
    echo json_encode(['status' => 'success', 'data' => $requests]);
} else {
    echo json_encode(['status' => 'empty', 'message' => 'No document requests found.']);
}

$conn->close();
?>
