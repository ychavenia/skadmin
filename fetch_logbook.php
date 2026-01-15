<?php
require_once '../db_connect.php';
header('Content-Type: application/json');

$query = "
  SELECT 
    l.*, 
    u.first_name, 
    u.surname, 
    u.position, 
    u.barangay,
    CONCAT(u.first_name, ' ', u.surname) AS full_name
  FROM logbook l
  JOIN users u ON l.user_id = u.id
  WHERE l.status = 'Pending'
  ORDER BY l.log_date DESC, l.time_in DESC
";

$result = $conn->query($query);

if (!$result) {
  echo json_encode([
    'success' => false, 
    'message' => 'Query failed', 
    'error' => $conn->error
  ]);
  exit;
}

$entries = [];

while ($row = $result->fetch_assoc()) {
  $entries[] = $row;
}

echo json_encode([
  'success' => true,
  'entries' => $entries
]);
?>
