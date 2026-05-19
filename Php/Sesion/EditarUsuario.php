<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header("Content-Type: application/json");
    include("../Conexion.php");

    $Id = $_POST['ID'];
    $NewUsuario = $_POST['Usuario'];
    $NewRol = $_POST['Rol'];
    

    if(empty($NewUsuario) || empty($NewRol) || empty($Id) ){
        echo json_encode(["error"=>"Error datos vacios"]);
        exit();
    }
    $comando = $Conexion->prepare("UPDATE usuarios
SET usuarios.Usuario = ?, usuarios.Rol = ?
WHERE usuarios.IdUsuario = ?");
    $comando->bind_param("ssi",$NewUsuario,$NewRol,$Id);
    if($comando->execute()){
        echo json_encode(["mensaje" => "Datos actualizados correctamente"]);
    }else{
        http_response_code(500);
        echo json_encode(["error" => "Error al guardar"]);
        exit();
    }
    $comando->close();
    $Conexion->close();

?>