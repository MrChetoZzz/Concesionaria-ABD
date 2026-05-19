<?php
$host = "localhost";
$user = "root"; 
$pass = "";
$db = "concesionaria";  

$Conexion = new Mysqli($host,$user,$pass,$db);  
$Conexion->set_charset("utf8");
if($Conexion->connect_error){
    http_response_code(500);    
    echo json_encode(["error" => "Error de conexión"]);
    exit();
}
?>