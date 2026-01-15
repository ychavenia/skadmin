<?php
require '../db_connect.php';
header('Content-Type: application/json');

if (isset($_GET['id'])) {
    $id = intval($_GET['id']);

    $sql = "
        SELECT a.email 
        FROM document_requests dr
        INNER JOIN auth a ON dr.user_id = a.user_id
        WHERE dr.id = $id
    ";

    $result = $conn->query($sql);

    if ($result && $result->num_rows > 0) {
        $row = $result->fetch_assoc();
        echo json_encode(['status' => 'success', 'email' => $row['email']]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Email not found']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No ID given']);
}

$conn->close();
?>
