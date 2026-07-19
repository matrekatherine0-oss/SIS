<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../controllers/StudentController.php";

$data = $_POST;

$photoName = "";

if (isset($_FILES["photo"]) && $_FILES["photo"]["error"] === 0) {

    $uploadDir = "../uploads/";

    $extension = pathinfo($_FILES["photo"]["name"], PATHINFO_EXTENSION);

    $photoName = time() . "_" . uniqid() . "." . $extension;

    move_uploaded_file(
        $_FILES["photo"]["tmp_name"],
        $uploadDir . $photoName
    );
}

$data["photo"] = $photoName;

$requiredFields = [
    "student_id",
    "first_name",
    "last_name",
    "gender",
    "birthdate",
    "course",
    "year_level",
    "section"
];

foreach ($requiredFields as $field) {
    if (!isset($data[$field]) || trim($data[$field]) === "") {
        echo json_encode([
            "success" => false,
            "message" => "$field is required."
        ]);
        exit;
    }
}

$data["middle_name"] = $data["middle_name"] ?? "";
$data["contact_number"] = $data["contact_number"] ?? "";
$data["email"] = $data["email"] ?? "";

$studentController = new StudentController();

echo json_encode($studentController->addStudent($data));