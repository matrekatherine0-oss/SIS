<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

require_once "../controllers/GradeController.php";

$grade = new GradeController();

echo json_encode($grade->getAllGrades());