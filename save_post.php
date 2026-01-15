<?php
session_start();
require '../db_connect.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit;
}

// Check if admin is logged in
if (!isset($_SESSION['admin_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Unauthorized: Admin not logged in.']);
    exit;
}

try {
    $postType = $_POST['postType'] ?? '';
    $description = $_POST['description'] ?? '';
    $eventDate = $_POST['eventDate'] ?? null;

    // Automatically get admin_id from session
    $adminId = intval($_SESSION['admin_id']);
    $userId = null;  // For now, only admin posting

    // Image Upload Handling
    $imagePaths = [null, null, null, null];  // image1 to image4
    $uploadDir = '../uploads/posts/';

    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    for ($i = 0; $i < 4; $i++) {
        if (isset($_FILES['images']['tmp_name'][$i]) && $_FILES['images']['tmp_name'][$i] != '') {
            $fileTmpPath = $_FILES['images']['tmp_name'][$i];
            $fileName = uniqid('post_img_') . '_' . basename($_FILES['images']['name'][$i]);
            $targetPath = $uploadDir . $fileName;

            if (move_uploaded_file($fileTmpPath, $targetPath)) {
                $imagePaths[$i] = 'uploads/posts/' . $fileName;  // Relative path for DB
            }
        }
    }

    // Use correct table name "posts"
    $stmt = $conn->prepare("INSERT INTO post (user_id, admin_id, post_type, description, event_date, image1, image2, image3, image4) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param(
        "iisssssss",
        $userId,
        $adminId,
        $postType,
        $description,
        $eventDate,
        $imagePaths[0],
        $imagePaths[1],
        $imagePaths[2],
        $imagePaths[3]
    );

    if ($stmt->execute()) {
        echo json_encode(['status' => 'success', 'message' => 'Post saved successfully.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to save post.']);
    }

    $stmt->close();
    $conn->close();

} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => 'Exception: ' . $e->getMessage()]);
}
?>
