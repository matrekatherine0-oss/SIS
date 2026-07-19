<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: PUT");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../controllers/CourseController.php";

$id = $_GET["id"] ?? 0;

$data = json_decode(file_get_contents("php://input"), true);

$controller = new CourseController();

echo json_encode($controller->updateCourse($id, $data));