<?php

class User
{
    private $conn;
    private $table = "users";

    public function __construct($database)
    {
        $this->conn = $database;
    }

    public function login($username)
    {
        $query = "SELECT * FROM " . $this->table . " WHERE username = :username LIMIT 1";

        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":username", $username);

        $stmt->execute();

        return $stmt;
    }
}