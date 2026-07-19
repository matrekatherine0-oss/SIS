<?php

require_once "../config/Database.php";
require_once "../models/Grade.php";

class GradeController
{
    private $db;
    private $grade;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->connect();
        $this->grade = new Grade($this->db);
    }

    // Get all grades
    public function getAllGrades()
    {
        $stmt = $this->grade->getAllGrades();

        $grades = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $grades[] = $row;
        }

        return [
            "success" => true,
            "data" => $grades
        ];
    }

    // Add grade
    public function addGrade($data)
    {
        if ($this->grade->addGrade($data)) {
            return [
                "success" => true,
                "message" => "Grade added successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to add grade."
        ];
    }

    // Get single grade
    public function getGradeById($id)
    {
        $grade = $this->grade->getGradeById($id);

        if ($grade) {
            return [
                "success" => true,
                "data" => $grade
            ];
        }

        return [
            "success" => false,
            "message" => "Grade not found."
        ];
    }

    // Update grade
    public function updateGrade($id, $data)
    {
        if ($this->grade->updateGrade($id, $data)) {
            return [
                "success" => true,
                "message" => "Grade updated successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to update grade."
        ];
    }

    // Delete grade
    public function deleteGrade($id)
    {
        if ($this->grade->deleteGrade($id)) {
            return [
                "success" => true,
                "message" => "Grade deleted successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to delete grade."
        ];
    }
}