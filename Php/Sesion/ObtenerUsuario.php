<?php
    session_start();
    header("Access-Control-Allow-Origin: *");
    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    include("../Conexion.php");
    $IdUsuario = $_POST['ID'];
    $currentUserId = $_SESSION['IdUsuario'];
    if ($IdUsuario == $currentUserId) {
        http_response_code(403);
        echo json_encode(["error" => "No puedes editarte a ti mismo."]);
        $Conexion ->close();
        exit();
    }
    $comando = $Conexion->prepare("SELECT IdUsuario, Usuario, Rol FROM usuarios WHERE IdUsuario = ?");
    $comando->bind_param("i", $IdUsuario);
    if($comando->execute()){
        $resultado = $comando->get_result();
        $usuario = $resultado->fetch_assoc();
        echo json_encode($usuario);
        exit();
    } else{
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener los datos."]);
        exit();
    }
    $comando->close();
    $Conexion->close();
?>