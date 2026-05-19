<?php
include('../Conexion.php');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$Filtrado = $_GET["Filtrado"] ?? 'todos';   
$FiltroSQL= "";

switch($Filtrado){
    case "admin":
        $FiltroSQL = "WHERE Rol = 'admin'";
        break;
    case "vendedores":
        $FiltroSQL = "WHERE Rol = 'vendedor'";
        break;
    case "mecanico":
        $FiltroSQL = "WHERE Rol = 'mecanico'";
        break;
    default:
        $FiltroSQL = "";
        break;
}
$Sql = $Conexion->prepare("SELECT IdUsuario, Usuario, Rol FROM usuarios $FiltroSQL");

if($Sql->execute()){
    $Resultado = $Sql->get_result();
    $Usuarios = [];
    while($Fila = $Resultado->fetch_assoc()){
        $Usuarios[] = $Fila;
    }
    echo json_encode($Usuarios);
    exit();
} else{
    http_response_code(500);
    echo json_encode(["error" => "Error al obtener los datos"]);
    exit();
}
$Sql->close();
$Conexion->close();
?>