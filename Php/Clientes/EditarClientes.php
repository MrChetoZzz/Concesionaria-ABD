<?php 
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");


    include("../Conexion.php");

    
    $Id = $_POST['Id'];
    $Colonia = $_POST['Colonia'];
    $Calle = $_POST['Calle'];
    $NumExt = $_POST['NumExt'];
    $Telefono = $_POST['Telefono'];


    if(empty($Colonia) || empty($Calle) || empty($NumExt)|| empty($Telefono) || empty($Id) ){
        echo json_encode(["error"=>"Error datos vacios"]);
        exit();
    }

    $comando = $Conexion->prepare("UPDATE cliente
SET cliente.Colonia = ?, cliente.Calle = ?, cliente.NumExt = ? ,cliente.Telefono = ?
WHERE cliente.IdCliente = ?");
    $comando->bind_param("ssisi",$Colonia,$Calle,$NumExt,$Telefono,$Id);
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