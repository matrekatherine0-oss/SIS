<?php

class Grade
{
    private $conn;
    private $table = "grades";

    public function __construct($database)
    {
        $this->conn = $database;
    }

    // Get all grades
    public function getAllGrades()
    {
        $query = "SELECT
                    grades.*,
                    students.first_name,
                    students.last_name
                  FROM grades
                  INNER JOIN students
                  ON grades.student_id = students.id
                  ORDER BY students.last_name ASC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    // Add grade
    public function addGrade($data)
    {
        $query = "INSERT INTO grades
        (student_id, subject, course, semester, school_year, grade)
        VALUES
        (:student_id, :subject, :course, :semester, :school_year, :grade)";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":student_id" => $data["student_id"],
            ":subject" => $data["subject"],
            ":course" => $data["course"],
            ":semester" => $data["semester"],
            ":school_year" => $data["school_year"],
            ":grade" => $data["grade"]
        ]);
    }

    // Get single grade
    public function getGradeById($id)
    {
        $query = "SELECT * FROM grades WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $stmt->execute([
            ":id" => $id
        ]);

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Update grade
    public function updateGrade($id, $data)
    {
        $query = "UPDATE grades SET
            student_id=:student_id,
            subject=:subject,
            course=:course,
            semester=:semester,
            school_year=:school_year,
            grade=:grade
            WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":student_id" => $data["student_id"],
            ":subject" => $data["subject"],
            ":course" => $data["course"],
            ":semester" => $data["semester"],
            ":school_year" => $data["school_year"],
            ":grade" => $data["grade"],
            ":id" => $id
        ]);
    }

    // Delete grade
    public function deleteGrade($id)
    {
        $query = "DELETE FROM grades WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":id" => $id
        ]);
    }
}