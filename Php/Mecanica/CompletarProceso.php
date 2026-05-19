<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header('Content-Type: application/json');
    

    $Conexion = new Mysqli("localhost","root","","concesionaria");
    if($Conexion->connect_error){
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Id = $_POST["ID"];

    $Consulta = $Conexion->prepare("UPDATE vehiculosreparacion SET Proceso=0 WHERE  IdVehiculoReparacion= ?;");
    $Consulta->bind_param("i",$Id);
    if($Consulta->execute()){
        echo json_encode(["mensaje" => "Proceso Actualizado"]);
    }
    else{
        echo json_encode(["error" => "Error al procesar"]);
        exit();
    }

    $Conexion->close();
    exit();
?>