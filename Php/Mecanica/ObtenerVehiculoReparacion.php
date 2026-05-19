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


    $Consulta = $Conexion->prepare("SELECT * from vehiculosreparacion
WHERE vehiculosreparacion.Proceso = 1");

    
    if($Consulta->execute()){

        $Resultado = $Consulta->get_result();
        $Inf = [];
        while($Fila = $Resultado->fetch_assoc()){
            $Inf[] = $Fila;
        }
        echo json_encode($Inf);
    }
    else{
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Conexion->close();
    exit();
?>