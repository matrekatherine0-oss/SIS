<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

require_once "../controllers/StudentController.php";

$controller = new StudentController();

echo json_encode($controller->getDashboardStats());