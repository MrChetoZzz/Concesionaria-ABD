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

    $Proceso = $_POST['Proceso'];
    $Modelo = $_POST['Modelo'];
    $Marca = $_POST['Marca'];
    $Cliente = $_POST['Cliente'];
    $FechaEntrada = $_POST['FechaEntrada'];
    $FechaSalida = $_POST["FechaSalida"];
    $ProblemaReportado = $_POST["ProblemaReportado"];
    $DiagnosticoInicial = $_POST["DiagnosticoInicial"];



    $comando = $Conexion->prepare("insert into vehiculosreparacion(Proceso,Marca,Modelo,FechaEntrada,FechaSalida,ProblemaReportado,DiagnosticoInicial,NombreCompleto) VALUES (?,?,?,?,?,?,?,?)");
    $comando->bind_param("isssssss",$Proceso,$Marca,$Modelo,$FechaEntrada,$FechaSalida,$ProblemaReportado,$DiagnosticoInicial,$Cliente);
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