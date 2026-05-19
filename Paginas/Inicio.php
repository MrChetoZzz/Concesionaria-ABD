<?php
    session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="../Css/Sesion.css">
    <link rel="stylesheet" href="../Css/Global.css">
    <link rel="stylesheet" href="../Css/Inicio.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" xintegrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
    <title>Inicio</title>
    
</head> 
    <body>
        <div id="Encabezado" class="animate__animated animate__fadeInDown">
            <?php
            if(session_status() == PHP_SESSION_NONE){
                session_start();
            }
            $is_logged = $_SESSION['logged_in'] ?? false;
            $user_rol = $_SESSION['Rol'] ?? '';
            if($is_logged && $user_rol=='admin'){
                
                echo' 
                
                <ul id="lista-de-opciones" class="animate__animated animate__fadeInUp animate__delay-1s">
                   <li class="lista-de-opciones"><a href="GestionDeVehiculos.html">Gestion de Vehiculos</a></li>
                   <li class="lista-de-opciones"><a href="GestionDeVentas.html">Ventas</a></li>
                   <li class="lista-de-opciones"><a href="Reportes.html">Reportes</a></li>
                   <li class="lista-de-opciones"><a href="Mecanica.html">Mecanica</a></li>
                   <li class="lista-de-opciones"><a href="Clientes.html">Clientes</a></li>
                </ul>
                <div class="login-icon animate__animated animate__fadeInUp animate__delay-1s" title="Cerrar Sesión">
                <a onclick="CerrarSesion()" >Cerrar Sesion</a> 
                <a onclick="CerrarSesion()" ><img src="../Imagenes/Iconos/user_icon.svg"></a>
                </div>
                  ';
                
                
            }elseif($is_logged && $user_rol == 'vendedor') {
                echo '
                <ul id="lista-de-opciones" class="animate__animated animate__fadeInUp animate__delay-1s">
                    <li class="lista-de-opciones"><a href="GestionDeVentas.html">Ventas</a></li>
                    <li class="lista-de-opciones"><a href="Clientes.html">Clientes</a></li>
                </ul>
                <div class="login-icon animate__animated animate__fadeInUp animate__delay-1s" title="Cerrar Sesión">
                <a onclick="CerrarSesion()" >Cerrar Sesión</a> 
                <a onclick="CerrarSesion()" ><img src="../Imagenes/Iconos/user_icon.svg"></a>
                </div>
                ';
            }elseif($is_logged && $user_rol == 'mecanico') {
   
                echo '
                <ul id="lista-de-opciones" class="animate__animated animate__fadeInUp animate__delay-1s">
                <li class="lista-de-opciones"><a href="Mecanica.html">Mecánica</a></li>
                </ul>
                <div class="login-icon animate__animated animate__fadeInUp animate__delay-1s" title="Cerrar Sesión">
                <a onclick="CerrarSesion()" >Cerrar Sesión</a> 
                <a onclick="CerrarSesion()" ><img src="../Imagenes/Iconos/user_icon.svg"></a>
                </div>
                ';
            }else{
                echo'
                <ul id="lista-de-opciones"  class="animate__animated animate__fadeInUp animate__delay-1s">
                <li class="lista-de-opciones"><a href="https://www.facebook.com/nicolas.antonio.18847876">Contáctanos</a><li>
                </ul>
                <div class="login-icon animate__animated animate__fadeInUp animate__delay-1s" title="Iniciar Sesión">
                <a  onclick="AbrirModalInicioSesion()">Iniciar Sesión</a> 
                <a  onclick="AbrirModalInicioSesion()"><img src="../Imagenes/Iconos/user_icon.svg"></a>
                </div>
                '
                ;   
}
           
?>
        </div>

        <div id="Mas-Auto" class="animate__animated animate__fadeInDown">
            <div id="Mas-Auto-Informacion" class="animate__animated animate__fadeInUp animate__delay-1s" >
                <h2 class="typewriter">Explora el carro de tus sueños</h2>
                <br>
                <a href="Marcas.html" id="Ver-mas" class="btn-accent" title="Explora nuestro catálogo">Ver Mas</a>
            </div>
        </div>
        <div id="Vehiculos-Marcas-Muestras" class="animate__animated animate__zoomIn animate__delay-1s">
            <h2>Algunos Vehículos</h2>
            <hr>
            <div id="Contenedor-General-Vehiculos">

                <!-- Tarjeta para Toyota -->
                <div class="tarjeta-marca">
                    <h3>Toyota</h3>
                    <div id="carouselToyota" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item carousel-Toyota active" data-bs-interval="4000"> 
                            </div>
                            <div class="carousel-item carousel-Toyota" data-bs-interval="4000">

                            </div>
                            <div class="carousel-item carousel-Toyota">

                            </div>

                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselToyota" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselToyota" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
                    </div>
                </div>
                
                <!-- Tarjeta para Nissan -->
                <div class="tarjeta-marca">
                    <h3>Nissan</h3>
                    <div id="carouselNissan" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item carousel-Nissan active" data-bs-interval="4000">      </div>
                            <div class="carousel-item carousel-Nissan" data-bs-interval="4000">     </div>
                            <div class="carousel-item carousel-Nissan">     </div>

                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselNissan" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselNissan" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
                    </div>
                </div>

                <!-- Tarjeta para Honda -->
                <div class="tarjeta-marca">
                    <h3>Honda</h3>
                    <div id="carouselHonda" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item carousel-Honda active" data-bs-interval="4000">      </div>
                            <div class="carousel-item carousel-Honda" data-bs-interval="4000">     </div>
                            <div class="carousel-item carousel-Honda">     </div>
                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselHonda" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselHonda" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
                    </div>
                </div>

                <!-- Tarjeta para Dodge -->
                <div class="tarjeta-marca">
                    <h3>Dodge</h3>
                    <div id="carouselDodge" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item carousel-Dodge active" data-bs-interval="4000"> </div>
                            <div class="carousel-item carousel-Dodge" data-bs-interval="4000"> </div>

                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselDodge" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselDodge" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
                    </div>
                </div>

                <!-- Tarjeta para Ford -->
                <div class="tarjeta-marca">
                    <h3>Ford</h3>
                    <div id="carouselFord" class="carousel slide" data-bs-ride="carousel">
                        <div class="carousel-inner">
                            <div class="carousel-item carousel-Ford active" data-bs-interval="4000"> </div>
                            <div class="carousel-item carousel-Ford" data-bs-interval="4000"> </div>
                            <div class="carousel-item carousel-Ford"> </div>
                        </div>
                        <button class="carousel-control-prev" type="button" data-bs-target="#carouselFord" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>
                        <button class="carousel-control-next" type="button" data-bs-target="#carouselFord" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>
                    </div>
                </div>

            </div>
        </div>

        <div id="Nuestras-Marcas" class="animate__animated animate__fadeInUp">
            <h2>Nuestras Marcas</h2>
            <ul id="Marcas">
                <li class="logo"><a href="Marcas.html#NissanTitulo"><img src="../Imagenes/Inicio/NissanLogo.png" alt="Logo Nissan"></a></li>
                <li class="logo"><a href="Marcas.html#ToyotaTitulo"><img src="../Imagenes/Inicio/ToyotaLogo.png" alt="Logo Toyota"></a></li>
                <li class="logo"><a href="Marcas.html#DodgeTitulo"><img src="../Imagenes/Inicio/DodgeLogo.png" alt="Logo Dodge"></a></li>
                <li class="logo"><a href="Marcas.html#HondaTitulo"><img src="../Imagenes/Inicio/Honda.png" alt="Logo Honda"></a></li>
                <li class="logo"><a href="Marcas.html#FordTitulo"><img src="../Imagenes/Inicio/FordLogo.png" alt="Logo Ford"></a></li>
            </ul>
        </div>

<?php
if(session_status() == PHP_SESSION_NONE){
    session_start();
}   
            $is_logged = $_SESSION['logged_in'] ?? false;
            if(!$is_logged){
                echo'
                <div class="modal-overlay animate__animated" id="form-sesion">
                <div class="login-page-container">
                <div class="card-section login-card">
                <div class="modal-header">
                <h1>Iniciar Sesión</h1> <button type="button" class="modal-close" onclick="CerrarModalInicioSesion()">&times;</button>
                </div>
           
                <form class="form-grid" action="">
                <div class="form-group">
                <label for="username">        
                <img src="../Imagenes/Iconos/user_icon.svg" alt="Icono de usuario" width="24px" style="filter: invert(1);">
                Usuario:
                </label>
                <input type="text" id="username" name="username" placeholder="Usuario">
                </div>
                <div class="form-group">
                <label for="password">
                <img src="../Imagenes/Iconos/password_icon.svg" alt="Icono de contraseña" width="24px" style="filter: invert(1);">
                Contraseña:
                </label>
                <input type="password" id="password" name="password" placeholder="Contraseña">
                </div>   
                <input class="btn btn-accent" type="button" value="Confirmar" id="LogInBtn">
                </form>
                </div>
                </div>
                </div>
        ';

            }

?>
        
<?php
if(session_status() == PHP_SESSION_NONE){
    session_start();
}   
            $is_logged = $_SESSION['logged_in'] ?? false;
            $user_rol = $_SESSION['Rol'] ?? '';
            if($is_logged && $user_rol=='admin'){
                echo'
                <a id="admin-link" title="Panel de administrador" href="PanelAdmin.php" class="animate__animated animate__fadeIn"><img src="../Imagenes/Iconos/admin_icon.svg"></a>
                ';
            }
?>




        <!-- Script de Bootstrap -->
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" xintegrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
        <script src="../Js/Inicio.js"></script>
        <script src="../Js/Sesion.js"></script>
        <script src="../Js/Global.js"></script>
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
    </body>
    
</html>