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

    $Marca = $_GET['marca'] ?? "No enviada";
    
    if($Marca !== "No enviada") {
        
        $Consulta = $Conexion->prepare("SELECT Modelo, Precio FROM vehiculo WHERE Marca = ?");
        $Consulta->bind_param("s", $Marca);
        $Consulta->execute();
        $Resultado = $Consulta->get_result();
        
        $Modelos = [];
        while($Fila = $Resultado->fetch_assoc()) {
            $Modelos[] = $Fila;
        }
        
        echo json_encode($Modelos);

    } else {
        echo json_encode(['message' => 'Received GET parameter: ']);
    }
    
    $Conexion->close();
    exit();
?>