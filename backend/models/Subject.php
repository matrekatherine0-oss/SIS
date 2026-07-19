<?php

class Subject
{
    private $conn;
    private $table = "subjects";

    public function __construct($db)
    {
        $this->conn = $db;
    }

    public function getAllSubjects()
    {
        $query = "SELECT * FROM {$this->table} ORDER BY id DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    public function getSubjectById($id)
    {
        $query = "SELECT * FROM {$this->table} WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();

        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function addSubject($data)
    {
        $query = "INSERT INTO {$this->table}
        (subject_code, subject_name, units, course_code, year_level, semester)
        VALUES
        (:subject_code, :subject_name, :units, :course_code, :year_level, :semester)";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":subject_code" => $data["subject_code"],
            ":subject_name" => $data["subject_name"],
            ":units" => $data["units"],
            ":course_code" => $data["course_code"],
            ":year_level" => $data["year_level"],
            ":semester" => $data["semester"]
        ]);
    }

    public function updateSubject($id, $data)
    {
        $query = "UPDATE {$this->table}
        SET
            subject_code=:subject_code,
            subject_name=:subject_name,
            units=:units,
            course_code=:course_code,
            year_level=:year_level,
            semester=:semester
        WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":subject_code"=>$data["subject_code"],
            ":subject_name"=>$data["subject_name"],
            ":units"=>$data["units"],
            ":course_code"=>$data["course_code"],
            ":year_level"=>$data["year_level"],
            ":semester"=>$data["semester"],
            ":id"=>$id
        ]);
    }

    public function deleteSubject($id)
    {
        $query = "DELETE FROM {$this->table} WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        return $stmt->execute([
            ":id"=>$id
        ]);
    }
}