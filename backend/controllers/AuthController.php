<?php

require_once "../config/Database.php";
require_once "../models/User.php";

class AuthController
{
    private $db;
    private $user;

    public function __construct()
    {
        $database = new Database();
        $this->db = $database->connect();
        $this->user = new User($this->db);
    }

    public function login($username, $password)
    {
        $stmt = $this->user->login($username);

        if ($stmt->rowCount() > 0) {

            $row = $stmt->fetch(PDO::FETCH_ASSOC);

            if (password_verify($password, $row['password'])) {

                return [
                    "success" => true,
                    "message" => "Login successful",
                    "user" => [
                        "id" => $row["id"],
                        "username" => $row["username"],
                        "fullname" => $row["fullname"]
                    ]
                ];

            } else {

                return [
                    "success" => false,
                    "message" => "Invalid password"
                ];

            }

        } else {

            return [
                "success" => false,
                "message" => "Username not found"
            ];

        }
    }
}