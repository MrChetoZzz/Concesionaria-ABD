<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");


    $Conexion = new Mysqli("localhost","root","","concesionaria");
    if($Conexion->connect_error){
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Marca = $_POST['Marca'];
    $Modelo = $_POST['Modelo'];
    $Año = $_POST['Año'];
    $Precio = $_POST['Precio'];
    $Estado = $_POST['Estado'];
    $ImagenSeleccionada = file_get_contents($_FILES['ImagenSeleccionada']['tmp_name']);

    if(empty($Marca) || empty($Modelo) || empty($Año) || empty($Precio)){
           echo json_encode(["error"=>"Error datos vacios"]);
        exit();
    }

    $comando = $Conexion->prepare("insert into vehiculo(Marca,Modelo,Precio,Año,Estado,Imagen) VALUES (?,?,?,?,?,?)");
    $null = NULL;
    $comando->bind_param("ssiiib",$Marca,$Modelo,$Precio,$Año,$Estado,$null);
    $comando->send_long_data(5,$ImagenSeleccionada);
    if($comando->execute()){
        echo json_encode(["mensaje" => "Datos guardados correctamente"]);
    }else{
        http_response_code(500);
        echo json_encode(["error" => "Error al guardar"]);
        exit();
    }
    $comando->close();
    $Conexion->close();

?>