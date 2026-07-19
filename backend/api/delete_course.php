<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: DELETE");

require_once "../controllers/CourseController.php";

$id = $_GET["id"] ?? 0;

$controller = new CourseController();

echo json_encode($controller->deleteCourse($id));