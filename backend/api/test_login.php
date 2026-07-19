<?php

require_once "../controllers/AuthController.php";

$auth = new AuthController();

$result = $auth->login("admin", "admin123");

echo "<pre>";
print_r($result);
echo "</pre>";