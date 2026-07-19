<?php

class Student
{
    private $conn;
    private $table = "students";

    public function __construct($database)
    {
        $this->conn = $database;
    }

    public function getAllStudents()
    {
        $query = "SELECT * FROM " . $this->table . " ORDER BY id DESC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }
   public function addStudent($data)
{
    $query = "INSERT INTO " . $this->table . "
    (student_id, first_name, middle_name, last_name, gender, birthdate, contact_number, email, course, year_level, section, photo)
    VALUES
    (:student_id, :first_name, :middle_name, :last_name, :gender, :birthdate, :contact_number, :email, :course, :year_level, :section, :photo)";

    $stmt = $this->conn->prepare($query);

    try {

        return $stmt->execute([
            ":student_id" => $data["student_id"],
            ":first_name" => $data["first_name"],
            ":middle_name" => $data["middle_name"],
            ":last_name" => $data["last_name"],
            ":gender" => $data["gender"],
            ":birthdate" => $data["birthdate"],
            ":contact_number" => $data["contact_number"],
            ":email" => $data["email"],
            ":course" => $data["course"],
            ":year_level" => $data["year_level"],
            ":section" => $data["section"],
            ":photo" => $data["photo"]
        ]);

    } catch (PDOException $e) {

        if ($e->getCode() == 23000) {
            return "duplicate";
        }

        throw $e;
    }
}
public function getStudentById($id)
{
    $query = "SELECT * FROM " . $this->table . " WHERE id = :id LIMIT 1";

    $stmt = $this->conn->prepare($query);
    $stmt->bindParam(":id", $id);
    $stmt->execute();

    return $stmt->fetch(PDO::FETCH_ASSOC);
}
public function updateStudent($id, $data)
{
    $query = "UPDATE " . $this->table . " SET
        student_id = :student_id,
        first_name = :first_name,
        middle_name = :middle_name,
        last_name = :last_name,
        gender = :gender,
        birthdate = :birthdate,
        contact_number = :contact_number,
        email = :email,
        course = :course,
        year_level = :year_level,
        section = :section
        WHERE id = :id";

    $stmt = $this->conn->prepare($query);

    return $stmt->execute([
        ":student_id" => $data["student_id"],
        ":first_name" => $data["first_name"],
        ":middle_name" => $data["middle_name"],
        ":last_name" => $data["last_name"],
        ":gender" => $data["gender"],
        ":birthdate" => $data["birthdate"],
        ":contact_number" => $data["contact_number"],
        ":email" => $data["email"],
        ":course" => $data["course"],
        ":year_level" => $data["year_level"],
        ":section" => $data["section"],
        ":id" => $id
    ]);
}
public function deleteStudent($id)
{
    $query = "DELETE FROM " . $this->table . " WHERE id = :id";

    $stmt = $this->conn->prepare($query);

    return $stmt->execute([
        ":id" => $id
    ]);
}
public function getDashboardStats()
{
    $query = "
        SELECT
            COUNT(*) AS total_students,
            SUM(CASE WHEN gender='Male' THEN 1 ELSE 0 END) AS male_students,
            SUM(CASE WHEN gender='Female' THEN 1 ELSE 0 END) AS female_students,
            COUNT(DISTINCT course) AS total_courses
        FROM students
    ";

    $stmt = $this->conn->prepare($query);
    $stmt->execute();

    return $stmt->fetch(PDO::FETCH_ASSOC);
}
public function getRecentStudents()
{
    $query = "SELECT *
              FROM students
              ORDER BY id DESC
              LIMIT 5";

    $stmt = $this->conn->prepare($query);
    $stmt->execute();

    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}
}