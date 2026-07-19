<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../controllers/CourseController.php";

$data = json_decode(file_get_contents("php://input"), true);

if (
    empty($data["course_code"]) ||
    empty($data["course_name"])
) {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required."
    ]);
    exit;
}

$controller = new CourseController();

echo json_encode($controller->addCourse($data));