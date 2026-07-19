<?php

require_once "../config/Database.php";
require_once "../models/Course.php";

class CourseController
{
    private $db;
    private $course;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->connect();
        $this->course = new Course($this->db);
    }

    // Get all courses
    public function getAllCourses()
    {
        $stmt = $this->course->getAllCourses();

        $courses = [];

        while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            $courses[] = $row;
        }

        return [
            "success" => true,
            "data" => $courses
        ];
    }

    // Add course
    public function addCourse($data)
    {
        if ($this->course->addCourse($data)) {
            return [
                "success" => true,
                "message" => "Course added successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to add course."
        ];
    }

    // Get single course
    public function getCourseById($id)
    {
        $course = $this->course->getCourseById($id);

        if ($course) {
            return [
                "success" => true,
                "data" => $course
            ];
        }

        return [
            "success" => false,
            "message" => "Course not found."
        ];
    }

    // Update course
    public function updateCourse($id, $data)
    {
        if ($this->course->updateCourse($id, $data)) {
            return [
                "success" => true,
                "message" => "Course updated successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to update course."
        ];
    }

    // Delete course
    public function deleteCourse($id)
    {
        if ($this->course->deleteCourse($id)) {
            return [
                "success" => true,
                "message" => "Course deleted successfully."
            ];
        }

        return [
            "success" => false,
            "message" => "Failed to delete course."
        ];
    }
}