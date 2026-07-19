<?php

require_once "../controllers/StudentController.php";

$studentController = new StudentController();

$data = [
    "student_id" => "2025-003",
    "first_name" => "Maria",
    "middle_name" => "Santos",
    "last_name" => "Lopez",
    "gender" => "Female",
    "birthdate" => "2005-05-10",
    "contact_number" => "09123456789",
    "email" => "maria@example.com",
    "course" => "BSIT",
    "year_level" => "2",
    "section" => "A"
];

$result = $studentController->addStudent($data);

echo "<pre>";
print_r($result);
echo "</pre>";