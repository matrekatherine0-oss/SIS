<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once "../controllers/SubjectController.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? 0;

$subject = new SubjectController();

echo json_encode($subject->updateSubject($id, $data));