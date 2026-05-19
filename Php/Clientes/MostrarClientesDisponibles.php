<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");

    include("../Conexion.php");

    //$Comando = $Conexion->prepare("Select * from vehiculo where Estado = true");
    $Comando = $Conexion->prepare("Select * from cliente");
    if($Comando->execute()){
        
        $Resultados = $Comando->get_result();
        $Clientes = [];
        while($Cliente = $Resultados->fetch_assoc()){
            $Clientes[] = $Cliente;

        }
        echo json_encode($Clientes);
    }
    else{
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener los datos"]);
        exit();
    }

    $Conexion->close();
    $Comando->close();
?>
