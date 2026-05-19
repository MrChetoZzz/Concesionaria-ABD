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
    // Limpiamos las comillas extra si vienen desde el JS antiguo
    $Marca = str_replace('"', '', $_GET["Marca"]);

    // Usamos ? para evitar errores de sintaxis y hackeos
    $Sql = $Conexion->prepare("SELECT * FROM vehiculo WHERE Marca = ?");
    $Sql->bind_param("s", $Marca); // "s" significa que es Texto (String)

    if($Sql->execute()){
        $Resultado = $Sql->get_result();
        $Vehiculos = [];
        
        while($Fila = $Resultado->fetch_assoc()){
            // Convertimos el BLOB a Base64 para que viaje en el JSON
            $Fila["Imagen"] = base64_encode($Fila["Imagen"]); 
            $Vehiculos[] = $Fila;
        }
        
        echo json_encode($Vehiculos);
        
    } else{
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener los datos"]);
    }
    
   $Conexion->close();
    $Sql->close();
?>