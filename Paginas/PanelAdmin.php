<?php
include('../Php/Sesion/VerificarAdmin.php')
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panel de Administrador</title>
    <link rel="stylesheet" href="../Css/Global.css">
    <link rel="stylesheet" href="../Css/PanelAdmin.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
</head>
<body class="animate__animated animate__fadeInUp">
    <div id="Encabezado" class="animate__animated animate__fadeInDown">
        <img src="../Imagenes/Iconos/arrow-return-left.svg" id="return" alt="Regresar" onclick="window.location.href='Inicio.php'">
        <h1 id="Titulo-Pag" class="animate__animated animate__fadeInUp animate__delay-1s">Panel de administrador</h1>
        <div class="header-spacer"></div>
    </div>
  <div class="container page-grid">
        
        <!-- BARRA DE NAVEGACIÓN LATERAL (ASIDE) -->
        <aside class="lateral-container animate__animated animate__fadeInLeft">
            <h3>Menú</h3>
            <a href="#Contenedor-Usuarios" class="aside-link">Usuarios</a>
            <a href="#Contenedor-Toyota" class="aside-link">Finanzas</a>
           
        </aside>
        
        <!-- CONTENIDO PRINCIPAL (MAIN) -->
        <main class="content-area animate__animated animate__fadeInUp">
            

            <section id="Contenedor-Usuarios" class="container-tab active animate__animated ">
                <div>
                 <div class="filtro-group">
                    <label for="Filtrar">Filtrar por rol:</label>
                    <select name="Filtrar" id="Filtrar">
                        <option value="todos">Todos</option>
                        <option value="admin">Administradores</option>
                        <option value="vendedores">Vendedores</option>
                        <option value="mecanico">Mecanicos</option>
                    </select>
                    <input type="text" id="buscador-usuarios" placeholder="Buscar usuarios" style="width: 50%">
                    <input type="button" value="Agregar Usuario" id="btn-agregar-usuario" class="btn btn-accent" onclick="abrirAgregarUsuario()">
                 </div>
                <div class="table-responsive">
                    <table id="tabla-usuarios" >
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre de usuario</th>
                                <th>Rol</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody id="tabla-usuarios-body">
                            <!-- Los datos de los usuarios se cargarán aquí dinámicamente -->
                        </tbody>
                    </table>    
                </div>
               
            </section>
            <section id="Contenedor-Toyota" class="container-tab animate__animated" >
                <h2>Finanzas</h2>
            </section>

    

        </main>
    </div>
    
      <div id="toast-container"></div>
<div id="custom-confirm-overlay">
    <div id="custom-confirm-box">
        <p id="confirm-message" style="margin-bottom: 20px; font-size: 1.1rem;"></p>
        <div id="confirm-buttons">
            <button id="confirm-yes" class="btn btn-primary" data-confirm-response="true">Sí, Confirmar</button>
            <button id="confirm-no" class="btn btn-cancel" data-confirm-response="false">Cancelar</button>
        </div>
    </div>
</div>  
<div id="form-container" >
 <!--Aqui se agregara el formulario correspondiente segun la seccion -->
    </div>
<div id="form-container-auxiliar">

</div>
<script src="../Js/PanelAdmin.js"></script>
<script src="../Js/Global.js"></script>
</body>
</html>