<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

header('Content-Type: application/json');

// Get raw POST data
$data = json_decode(file_get_contents('php://input'), true);

// Validate input
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid input"]);
    exit;
}

// Connect to DB
$conn = new mysqli("localhost", "root", "", "people_db"); // Change DB name

if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Connection failed"]));
}

// Prepare data
$name = $conn->real_escape_string($data['name']);
$email = $conn->real_escape_string($data['email']);
$age = (int)$data['age'];
$phone = $conn->real_escape_string($data['phone']);
$gender = $conn->real_escape_string($data['gender']);
$hobbies = $conn->real_escape_string($data['hobbies']);
$country = $conn->real_escape_string($data['country']);
$state = $conn->real_escape_string($data['state']);
$city = $conn->real_escape_string($data['city']);

// Insert into table
$sql = "INSERT INTO people (name, email, age, phone, gender, hobbies, country, state, city)
        VALUES ('$name', '$email', $age, '$phone', '$gender', '$hobbies', '$country', '$state', '$city')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>
