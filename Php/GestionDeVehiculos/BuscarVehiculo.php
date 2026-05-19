<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");




    $Servidor = new mysqli("localhost","root","","concesionaria");
    
    if($Servidor->connect_error){
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Marca = $_GET['Marca'] ?? '';
    $Modelo = $_GET['Modelo'] ??'';
    $Año = $_GET['Año'] ?? '';

    if($Marca === '' && $Modelo === '' && $Año===''){
        echo json_encode([]);
        exit();
    }

    $ServerComando = $Servidor->prepare("Select * from vehiculo where Marca = ? and Modelo = ? and Año = ?");
    $ServerComando->bind_param("ssi",$Marca,$Modelo,$Año);
    $ServerComando->execute();
    $Resultados = $ServerComando->get_result();

    $Vehiculos = [];
    while($Vehiculo = $Resultados->fetch_assoc()){
        $Vehiculo["Imagen"] = base64_encode($Vehiculo["Imagen"]);
        $Vehiculos[] = $Vehiculo;
    }

    echo json_encode($Vehiculos);
    $Servidor->close();
    $ServerComando->close();
?>