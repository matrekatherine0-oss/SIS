<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

require_once "../controllers/CourseController.php";

$course = new CourseController();

echo json_encode($course->getAllCourses());