<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once "../controllers/GradeController.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;

$grade = new GradeController();

echo json_encode($grade->updateGrade($id, $data));