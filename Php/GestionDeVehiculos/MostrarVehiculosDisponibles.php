<?php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");




    $Conexion = mysqli_connect("localhost","root","","concesionaria");
    if($Conexion->connect_error){
        http_response_code(500);
        echo json_encode(["error" => "Error de conexión"]);
        exit();
    }

    $Filtrado = $_GET["Filtrado"];
    $FiltroSQl = "";

    switch($Filtrado){
        case "Modelo-Ascendente":
            $FiltroSQl = "ORDER BY Modelo asc";
            break;
        case "Modelo-Descendente":
            $FiltroSQl = "ORDER BY Modelo desc";
            break;
        case "Marca-Ascendente":
            $FiltroSQl = "ORDER BY Marca asc";
            break;
        case "Marca-Descendente":
            $FiltroSQl = "ORDER BY Marca desc";
            break;
        case "Precio-Ascendente":
            $FiltroSQl = "ORDER BY Precio asc";
            break;
        case "Precio-Descendente":
            $FiltroSQl = "ORDER BY Precio desc";
            break;
        case "Año-Ascendente":
            $FiltroSQl = "ORDER BY Año asc";
            break;
        case "Año-Descendente":
            $FiltroSQl = "ORDER BY Año desc";
            break;
        default:
            $FiltroSQl = "";
            break;
    }
    //$Comando = $Conexion->prepare("Select * from vehiculo where Estado = true");
    $Comando = $Conexion->prepare("Select * from vehiculo $FiltroSQl");
    if($Comando->execute()){
        
        $Resultados = $Comando->get_result();
        
        $Vehiculos = [];
        while($Vehiculo = $Resultados->fetch_assoc()){
        
            $Vehiculo["Imagen"] = base64_encode($Vehiculo["Imagen"]);
            $Vehiculos[] = $Vehiculo;

        }
        echo json_encode($Vehiculos);
    }
    else{
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener los datos"]);
        exit();
    }

    $Conexion->close();
    $Comando->close();
?>