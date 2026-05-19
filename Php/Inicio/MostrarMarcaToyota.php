<?php 
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");


    $Conexcion = mysqli_connect("localhost","root","","concesionaria");
    if($Conexcion->connect_error){
        http_response_code(500);
        die("Conexion Fallida: ".$Conexcion->connect_error);
    }

    $Sql = $Conexcion->prepare("select * from vehiculo where Marca = 'Toyota' limit 3");

    if($Sql->execute()){
        $Resultado = $Sql->get_result();
        $Vehiculos = [];
        while($Fila = $Resultado->fetch_assoc()){
            $Fila["Imagen"] = base64_encode($Fila["Imagen"]); 
            $Vehiculos[] = $Fila;
        }
        echo json_encode($Vehiculos);
    } else{
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener los datos"]);
        exit();
    }
    $Sql->close();
    $Conexcion->close();
?>