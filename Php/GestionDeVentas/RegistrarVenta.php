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
    
    $MetodoPago = $_POST["MetodoPago"];
    $Nombre = $_POST["Cliente"];
    $Modelo = $_POST["Modelo"];
    $Marca = $_POST["Marca"];
    $Fecha = $_POST["Fecha"];


    //Pago en efectivo
    if($MetodoPago == "Efectivo"){
        $Monto = $_POST["Monto"];
        
        if(empty($Nombre) || empty($Modelo) || empty($Marca) || empty($Fecha) || empty($Monto)){
            echo json_encode(["error"=>"Hay datos vacios"]);
            exit();
        }

        $Comando = $Conexion->prepare("INSERT INTO ventas(ventas.IdCliente,ventas.IdAuto,Fecha)
SELECT c.IdCliente,v.IdAuto,? FROM cliente AS c, vehiculo AS v
WHERE c.NombreCompleto = ? AND v.Modelo = ? AND v.Marca= ?");
    
        $Comando->bind_param("ssss",$Fecha,$Nombre,$Modelo,$Marca);

        if($Comando->execute()){
            
            $Comando2 = $Conexion->prepare("INSERT INTO efectivo(efectivo.Folio,efectivo.Monto)
SELECT Max(ventas.Folio), ?  from ventas");

            $Comando2->bind_param("i",$Monto);
            if($Comando2->execute()){
                echo json_encode(["mensaje" => "Venta completada"]);
            }
            else{
                http_response_code(500);            
                echo json_encode(["error" => "Error al guardar"]);
                exit();
            }
        }
        else{
            http_response_code(500);            
            echo json_encode(["error" => "Error al guardar"]);
            exit();
        }

    }
    elseif ($MetodoPago == "Tarjeta de Credito"){
        
        $NombreTitular = $_POST["Nombre-Titular-Credito"];
        $NumeroTarjeta = $_POST["Numero-Tarjeta-Credito"];

        if(empty($Nombre) || empty($Modelo) || empty($Marca) || empty($Fecha) || empty($NombreTitular) || empty($NumeroTarjeta)){
            echo json_encode(["error"=>"Hay datos vacios"]);
            exit();
        }
        if(strlen($NumeroTarjeta) <16){
            echo json_encode(["error"=>"El numero de tarjeta debe tener 16 digitos"]);
            exit();
        }

        $Comando = $Conexion->prepare("INSERT INTO ventas(ventas.IdCliente,ventas.IdAuto,Fecha)
SELECT c.IdCliente,v.IdAuto,? FROM cliente AS c, vehiculo AS v
WHERE c.NombreCompleto = ? AND v.Modelo = ? AND v.Marca= ?");
    
        $Comando->bind_param("ssss",$Fecha,$Nombre,$Modelo,$Marca);

        if($Comando->execute()){
            
            $ComandoCredito = $Conexion->prepare("INSERT INTO credito(NombreTitular,NumeroTarjeta,Folio)
SELECT ?,?,MAX(Folio) FROM ventas");
            $ComandoCredito->bind_param("si",$NombreTitular,$NumeroTarjeta);
            
            if($ComandoCredito->execute()){
                echo json_encode(["mensaje"=>"Venta completada"]);
            }else{
                echo json_encode(["error"=>"Error credito"]);
                exit();
            }
        }
        else{
            http_response_code(500);            
            echo json_encode(["error" => "Error al guardar"]);
            exit();
        }
    }
    elseif($MetodoPago == "Tarjeta de Debito"){
        $NombreTitular = $_POST["Nombre-Titular-Debito"];
        $NumeroTarjeta = $_POST["Numero-Tarjeta-Debito"];

        if(empty($Nombre) || empty($Modelo) || empty($Marca) || empty($Fecha) || empty($NombreTitular) || empty($NumeroTarjeta)){
            echo json_encode(["error"=>"Hay datos vacios"]);
            exit();
        }
        if(strlen($NumeroTarjeta) <16){
            echo json_encode(["error"=>"El numero de tarjeta debe tener 16 digitos"]);
            exit();
        }

        $Comando = $Conexion->prepare("INSERT INTO ventas(ventas.IdCliente,ventas.IdAuto,Fecha)
SELECT c.IdCliente,v.IdAuto,? FROM cliente AS c, vehiculo AS v
WHERE c.NombreCompleto = ? AND v.Modelo = ? AND v.Marca= ?");
    
        $Comando->bind_param("ssss",$Fecha,$Nombre,$Modelo,$Marca);

        if($Comando->execute()){
            
            $ComandoDebito = $Conexion->prepare("INSERT INTO debito(NombreTitular,NumeroTarjeta,Folio)
SELECT ?,?,MAX(Folio) FROM ventas");
            $ComandoDebito->bind_param("si",$NombreTitular,$NumeroTarjeta);
            
            if($ComandoDebito->execute()){
                echo json_encode(["mensaje"=>"Venta completada"]);
            }else{
                echo json_encode(["error"=>"Error debito"]);
                exit();
            }
        }
        else{
            http_response_code(500);            
            echo json_encode(["error" => "Error al guardar"]);
            exit();
        }
    }
    else{
        echo json_encode(["error" => "Error"]);
    }

    $Conexion->close();
    exit();



?>