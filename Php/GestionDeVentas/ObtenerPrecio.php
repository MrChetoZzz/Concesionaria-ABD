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

    $Modelo = $_GET['modelo'] ?? "No enviada";
    
    if($Modelo !== "No enviada") {
        
        $Consulta = $Conexion->prepare("SELECT  Precio FROM vehiculo WHERE Modelo = ?");
        $Consulta->bind_param("s", $Modelo);
        $Consulta->execute();
        $Resultado = $Consulta->get_result();
        
        $PrecioModelo = [];
        while($Fila = $Resultado->fetch_assoc()) {
            $PrecioModelo[] = $Fila;
        }
        
        echo json_encode($PrecioModelo);

    } else {
        echo json_encode(['message' => 'Received GET parameter: ']);
    }
    
    $Conexion->close();
    exit();
?>