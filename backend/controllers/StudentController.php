<?php

require_once "../config/Database.php";
require_once "../models/Student.php";

class StudentController
{
    private $db;
    private $student;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->connect();
        $this->student = new Student($this->db);
    }

    public function getAllStudents()
    {
        $stmt = $this->student->getAllStudents();

        $students = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $students[] = $row;
        }

        return [
            "success" => true,
            "data" => $students
        ];
    }
   public function addStudent($data)
{
    $result = $this->student->addStudent($data);

    if ($result === true) {
        return [
            "success" => true,
            "message" => "Student added successfully."
        ];
    }

    if ($result === "duplicate") {
        return [
            "success" => false,
            "message" => "Student ID already exists."
        ];
    }

    return [
        "success" => false,
        "message" => "Failed to add student."
    ];
}
public function getStudentById($id)
{
    $student = $this->student->getStudentById($id);

    if ($student) {
        return [
            "success" => true,
            "data" => $student
        ];
    } else {
        return [
            "success" => false,
            "message" => "Student not found."
        ];
    }
}
public function updateStudent($id, $data)
{
    $result = $this->student->updateStudent($id, $data);

    if ($result) {
        return [
            "success" => true,
            "message" => "Student updated successfully."
        ];
    } else {
        return [
            "success" => false,
            "message" => "Failed to update student."
        ];
    }
}
public function deleteStudent($id)
{
    $result = $this->student->deleteStudent($id);

    if ($result) {
        return [
            "success" => true,
            "message" => "Student deleted successfully."
        ];
    } else {
        return [
            "success" => false,
            "message" => "Failed to delete student."
        ];
    }
}
public function getDashboardStats()
{
    return [
        "success" => true,
        "data" => $this->student->getDashboardStats()
    ];
}
public function getRecentStudents()
{
    return [
        "success" => true,
        "data" => $this->student->getRecentStudents()
    ];
}
}