<?php
require '../db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $full_name = mysqli_real_escape_string($conn, $_POST['full_name']);
    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    $profile_picture_path = null;

    if (isset($_FILES['profile_picture']) && $_FILES['profile_picture']['error'] === 0) {
        $targetDir = "../uploads/admin_profiles/";
        if (!file_exists($targetDir)) {
            mkdir($targetDir, 0777, true);
        }

        $fileName = uniqid('admin_') . "_" . basename($_FILES['profile_picture']['name']);
        $targetFile = $targetDir . $fileName;

        if (move_uploaded_file($_FILES['profile_picture']['tmp_name'], $targetFile)) {
            $profile_picture_path = "uploads/admin_profiles/" . $fileName;
        }
    }

    $stmt = $conn->prepare("INSERT INTO admin (full_name, email, password, profile_picture) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $full_name, $email, $password, $profile_picture_path);

    if ($stmt->execute()) {
        echo json_encode(['status' => 'success', 'message' => 'Admin registered successfully!']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to register admin. Maybe email already exists?']);
    }

    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
}
?>
