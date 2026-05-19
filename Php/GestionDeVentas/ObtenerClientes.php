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

    $Consulta = $Conexion->prepare("SELECT NombreCompleto FROM cliente ");
   
    
    if($Consulta->execute()){
        $Resultado = $Consulta->get_result();   
        $Clientes = [];
        while($Fila = $Resultado->fetch_assoc()) {
            $Clientes[] = $Fila;
        }
        
        echo json_encode($Clientes);
    }else{
        http_response_code(500);
        echo json_encode(["error" => "Error en la consulta"]);
        $Conexion->close();
        exit();
    }
 
    $Conexion->close();
    exit();
?>