<?php
    session_start();

    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    header('Content-Type: application/json');

    include("../Conexion.php");

    $username = $_POST['Usuario'] ?? '';
    $password = $_POST['Contrasena'] ?? '';

    if (empty($username) || empty($password)) {
    echo json_encode(["success" => false, "mensaje" => "Usuario o contraseña vacíos."]);
    exit();
}
    $comando = $Conexion->prepare("SELECT * FROM usuarios WHERE Usuario = ?");
    $comando->bind_param("s", $username);
    $comando->execute();
    $resultado = $comando->get_result();

    if ($resultado->num_rows > 0) {
    $userDB = $resultado->fetch_assoc();

    if(password_verify($password, $userDB['Password'])) {
        $_SESSION['logged_in'] = true;
        $_SESSION['Usuario'] = $userDB['Usuario'];
        $_SESSION['IdUsuario'] = $userDB['IdUsuario'];
        $_SESSION['Rol'] = $userDB['Rol'];
        echo json_encode(["success" => true, "mensaje" => "Inicio de sesión exitoso."]);
        exit();
    } else {
        echo json_encode(["success" => false, "mensaje" => "Contraseña incorrecta."]);
        exit();     
    }
    } else {
    echo json_encode(["success" => false, "mensaje" => "Usuario no encontrado."]);
    exit();
    }
    $comando->close();
    $Conexion->close();
    exit();
?>