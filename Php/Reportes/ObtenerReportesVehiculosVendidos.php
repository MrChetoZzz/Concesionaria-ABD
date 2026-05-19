<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header('Content-Type: application/json');
    

        include("../Conexion.php");


    $Consulta = $Conexion->prepare("SELECT Marca, Modelo, COUNT(Modelo) AS unidades, Sum(Precio) AS total  from ventas
INNER JOIN vehiculo on ventas.IdAuto = vehiculo.IdAuto
GROUP BY Modelo
ORDER BY COUNT(Modelo) desc");

    if($Consulta->execute()){
        $Datos = [];
        $Respuesta = $Consulta->get_result();
        while($Fila = $Respuesta->fetch_assoc()){
            $Datos[] = $Fila;
        }
        echo json_encode($Datos);
    }else{
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Conexion->close();
    exit();
?>