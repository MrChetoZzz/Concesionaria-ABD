<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header('Content-Type: application/json');

    include("../Conexion.php");

    $Usuario = $_POST['Usuario'];
    $Contraseña = password_hash($_POST['Contraseña'], PASSWORD_DEFAULT);
    $Rol = $_POST['Rol'];
    
    if(empty($Usuario) || empty($Contraseña) || empty($Rol)){
        echo json_encode(["error"=>"Error datos vacios"]);
        exit();
    }
    $verificacion = $Conexion->prepare("SELECT * FROM usuarios WHERE Usuario = ?");
    $verificacion->bind_param("s",$Usuario);
    $verificacion->execute();
    $resultado = $verificacion->get_result();
    if($resultado->num_rows > 0){
        http_response_code(409);
        echo json_encode(["error" => "El nombre de usuario ya existe"]);
        exit();
    }
    $comando = $Conexion->prepare("insert into usuarios(Usuario,Password,Rol) VALUES (?,?,?)");
    $comando->bind_param("sss",$Usuario,$Contraseña,$Rol);
    if($comando->execute()){
        echo json_encode(["mensaje" => "Datos guardados correctamente"]);
    }else{
        http_response_code(500);
        echo json_encode(["error" => "Error al guardar"]);
        exit();
    }
    $verificacion->close();
    $comando->close();
    $Conexion->close();
    exit();
?>