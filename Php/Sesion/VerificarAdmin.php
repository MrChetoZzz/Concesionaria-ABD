<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header("Location: ../Paginas/Sesion.html"); 
    exit();
}
if ($_SESSION['Rol'] !== 'admin') {
    header("Location: ../Paginas/Inicio.php"); 
    exit();
}

?>