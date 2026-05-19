<?php 
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");


    include("../Conexion.php");

    
    $Nombre = $_POST['Nombre'];
    $Apellidos = $_POST['Apellidos'];
    $Colonia = $_POST['Colonia'];
    $Calle = $_POST['Calle'];
    $NumExt = $_POST['Num-Ext'];
    $Curp = $_POST['Curp'];
    $Telefono = $_POST['Telefono'];
    $NombreCompleto = $_POST['NombreCompleto'];

    if(empty($Nombre) || empty($Apellidos) || empty($Colonia) || empty($Calle) || empty($NumExt) || empty($Curp) || empty($Telefono)){
        echo json_encode(["error"=>"Error datos vacios"]);
        exit();
    }

    $comando = $Conexion->prepare("insert into cliente(NombreCliente,Apellidos,Colonia,Calle,NumExt,Curp,Telefono,NombreCompleto) VALUES (?,?,?,?,?,?,?,?)");
    $comando->bind_param("ssssisss",$Nombre,$Apellidos,$Colonia,$Calle,$NumExt,$Curp,$Telefono,$NombreCompleto);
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