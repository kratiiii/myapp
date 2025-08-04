<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"));
$id = $data->id;

$sql = "DELETE FROM people WHERE id = $id";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
