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

    $Filtrado = $_GET["Filtrado"];
    $FiltroSQl = "";

    switch($Filtrado){
        case "Nombre-Ascendente":
            $FiltroSQl = "ORDER BY NombreCompleto asc";
            break;
        case "Nombre-Descendente":
            $FiltroSQl = "ORDER BY NombreCompleto desc";
            break;
        case "Folio-Ascendente":
            $FiltroSQl = "ORDER BY Folio asc";
            break;
        case "Folio-Descendente":
            $FiltroSQl = "ORDER BY Folio desc";
            break;
        case "Marca-Ascendente":
            $FiltroSQl = "ORDER BY Marca asc";
            break;
        case "Marca-Descendente":
            $FiltroSQl = "ORDER BY Marca desc";
            break;
        case "Modelo-Ascendente":
            $FiltroSQl = "ORDER BY Modelo asc";
            break;
        case "Modelo-Descendente":
            $FiltroSQl = "ORDER BY Modelo desc";
            break;
        case "Precio-Ascendente":
            $FiltroSQl = "ORDER BY Precio asc";
            break;
        case "Precio-Descendente":
            $FiltroSQl = "ORDER BY Precio desc";
            break;
        case "Fecha-Ascendente":
            $FiltroSQl = "ORDER BY Fecha asc";
            break;
        case "Fecha-Descendente":
            $FiltroSQl = "ORDER BY Fecha desc";
            break;
        default:
            $FiltroSQl = "";
            break;
    }

    $Consulta = $Conexion->prepare("SELECT Folio,Fecha,NombreCompleto,Marca,Modelo,Precio FROM ventas
INNER JOIN cliente ON ventas.IdCliente = cliente.IdCliente
INNER JOIN vehiculo ON ventas.IdAuto = vehiculo.IdAuto $FiltroSQl");
    if($Consulta->execute()){
        $Resultado = $Consulta->get_result();
        $Ventas = [];
        while($Fila = $Resultado->fetch_assoc()){
            $Ventas[] = $Fila;
        }
        echo json_encode($Ventas);
    }
    else{
        http_response_code(500);
        echo json_encode(["error" => "Error en la consulta"]);
        $Conexion->close();
        exit();
    }


    $Conexion->close();
    exit();
?>