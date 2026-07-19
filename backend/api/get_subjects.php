<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");

require_once "../controllers/SubjectController.php";

$subject = new SubjectController();

echo json_encode($subject->getAllSubjects());