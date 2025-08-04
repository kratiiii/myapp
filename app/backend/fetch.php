<?php
include "db.php";

$sql = "SELECT * FROM people";
$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $row['hobbies'] = explode(", ", $row['hobbies']);
    $data[] = $row;
}

echo json_encode($data);
?>
