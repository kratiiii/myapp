<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"));

$id = $data->id;
$name = $data->name;
$age = $data->age;
$phone = $data->phone;
$gender = $data->gender;
$hobbies = implode(", ", $data->hobbies);
$country = $data->country;
$state = $data->state;
$city = $data->city;

$sql = "UPDATE people SET 
        name='$name', age='$age', phone='$phone',
        gender='$gender', hobbies='$hobbies',
        country='$country', state='$state', city='$city'
        WHERE id = $id";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
