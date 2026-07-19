<?php

require_once "../config/Database.php";
require_once "../models/Subject.php";

class SubjectController
{
    private $db;
    private $subject;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->connect();
        $this->subject = new Subject($this->db);
    }

    // Get all subjects
    public function getAllSubjects()
    {
        $stmt = $this->subject->getAllSubjects();

        $subjects = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $subjects[] = $row;
        }

        return [
            "success" => true,
            "data" => $subjects
        ];
    }

    // Get one subject
    public function getSubjectById($id)
    {
        $subject = $this->subject->getSubjectById($id);

        if ($subject) {
            return [
                "success" => true,
                "data" => $subject
            ];
        }

        return [
            "success" => false,
            "message" => "Subject not found."
        ];
    }

    // Add subject
    public function addSubject($data)
    {
        if ($this->subject->addSubject($data)) {
            return [
                "success" => true,
                "message" => "Subject added successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to add subject."
        ];
    }

    // Update subject
    public function updateSubject($id, $data)
    {
        if ($this->subject->updateSubject($id, $data)) {
            return [
                "success" => true,
                "message" => "Subject updated successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to update subject."
        ];
    }

    // Delete subject
    public function deleteSubject($id)
    {
        if ($this->subject->deleteSubject($id)) {
            return [
                "success" => true,
                "message" => "Subject deleted successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to delete subject."
        ];
    }
}