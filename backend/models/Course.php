<?php

class Course
{
    private $conn;
    private $table = "courses";

    public function __construct($database)
    {
        $this->conn = $database;
    }

    // Get all courses
    public function getAllCourses()
    {
        $query = "SELECT * FROM " . $this->table . " ORDER BY course_code ASC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    // Add course
    public function addCourse($data)
    {
        $query = "INSERT INTO " . $this->table . "
        (course_code, course_name)
        VALUES
        (:course_code, :course_name)";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":course_code" => $data["course_code"],
            ":course_name" => $data["course_name"]
        ]);
    }

    // Get single course
    public function getCourseById($id)
    {
        $query = "SELECT * FROM " . $this->table . " WHERE id = :id LIMIT 1";

        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            ":id" => $id
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Update course
    public function updateCourse($id, $data)
    {
        $query = "UPDATE " . $this->table . "
        SET
            course_code = :course_code,
            course_name = :course_name
        WHERE id = :id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":course_code" => $data["course_code"],
            ":course_name" => $data["course_name"],
            ":id" => $id
        ]);
    }

    // Delete course
    public function deleteCourse($id)
    {
        $query = "DELETE FROM " . $this->table . " WHERE id = :id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":id" => $id
        ]);
    }
}