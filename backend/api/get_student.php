<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../controllers/StudentController.php";

if (!isset($_GET["id"])) {
    echo json_encode([
        "success" => false,
        "message" => "Student ID is required."
    ]);
    exit;
}

$studentController = new StudentController();

echo json_encode(
    $studentController->getStudentById($_GET["id"])
);