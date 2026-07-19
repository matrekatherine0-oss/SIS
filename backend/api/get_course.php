<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

require_once "../controllers/CourseController.php";

$id = $_GET["id"] ?? 0;

$controller = new CourseController();

echo json_encode($controller->getCourseById($id));