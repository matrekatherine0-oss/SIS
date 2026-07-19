<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: DELETE");

require_once "../controllers/SubjectController.php";

$id = $_GET["id"] ?? 0;

$subject = new SubjectController();

echo json_encode($subject->deleteSubject($id));