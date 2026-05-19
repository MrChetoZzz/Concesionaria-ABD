// Función auxiliar para formato de moneda
function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}

// --- Carousel TOYOTA ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Inicio/MostrarMarcaToyota.php`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) {
            // showToast("No hay vehiculos disponibles","error");
            return;
        }

        const Divs = document.querySelectorAll('.carousel-Toyota');
        
        Datos.forEach((vehiculo, index) => {
            // Verificamos si existe el div correspondiente en el carrusel
            if (Divs[index]) {
                // OPTIMIZACIÓN: Escribimos todo el HTML de un solo golpe con '=' en lugar de '+='
                // CORRECCIÓN: Unimos las clases "ImagenCaruselToyota" y "d-block w-80" en un solo atributo class
                Divs[index].innerHTML = `
                    <img src="data:image/jpeg;base64,${vehiculo.Imagen}" class="ImagenCaruselToyota d-block w-80" alt="${vehiculo.Modelo}">
                    <strong><p>${vehiculo.Marca} | ${vehiculo.Modelo} | ${vehiculo.Año}</p></strong>
                `;
            }
        });
    }).catch((ex)=>{console.log(ex)});
});

// --- Carousel NISSAN ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Inicio/MostrarMarcaNissan.php`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const Divs = document.querySelectorAll('.carousel-Nissan');
        
        Datos.forEach((vehiculo, index) => {
            if (Divs[index]) {
                Divs[index].innerHTML = `
                    <img src="data:image/jpeg;base64,${vehiculo.Imagen}" class="ImagenCaruselNissan d-block w-80" alt="${vehiculo.Modelo}">
                    <strong><p>${vehiculo.Marca} | ${vehiculo.Modelo} | ${vehiculo.Año}</p></strong>
                `;
            }
        });
    }).catch((ex)=>{console.log(ex)});
});

// --- Carousel HONDA ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Inicio/MostrarMarcaHonda.php`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const Divs = document.querySelectorAll('.carousel-Honda');
        
        Datos.forEach((vehiculo, index) => {
            if (Divs[index]) {
                Divs[index].innerHTML = `
                    <img src="data:image/jpeg;base64,${vehiculo.Imagen}" class="ImagenCaruselHonda d-block w-80" alt="${vehiculo.Modelo}">
                    <strong><p>${vehiculo.Marca} | ${vehiculo.Modelo} | ${vehiculo.Año}</p></strong>
                `;
            }
        });
    }).catch((ex)=>{console.log(ex)});
});

// --- Carousel DODGE ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Inicio/MostrarMarcaDodge.php`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const Divs = document.querySelectorAll('.carousel-Dodge');
        
        Datos.forEach((vehiculo, index) => {
            if (Divs[index]) {
                Divs[index].innerHTML = `
                    <img src="data:image/jpeg;base64,${vehiculo.Imagen}" class="ImagenCaruselDodge d-block w-80" alt="${vehiculo.Modelo}">
                    <strong><p>${vehiculo.Marca} | ${vehiculo.Modelo} | ${vehiculo.Año}</p></strong>
                `;
            }
        });
    }).catch((ex)=>{console.log(ex)});
});

// --- Carousel FORD ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Inicio/MostrarMarcaFord.php`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const Divs = document.querySelectorAll('.carousel-Ford');
        
        Datos.forEach((vehiculo, index) => {
            if (Divs[index]) {
                Divs[index].innerHTML = `
                    <img src="data:image/jpeg;base64,${vehiculo.Imagen}" class="ImagenCaruselFord d-block w-80" alt="${vehiculo.Modelo}">
                    <strong><p>${vehiculo.Marca} | ${vehiculo.Modelo} | ${vehiculo.Año}</p></strong>
                `;
            }
        });
    }).catch((ex)=>{console.log(ex)});
});

function buildHTML(){
    let viewportWidth = window.innerWidth || document.documentElement.clientWidth;  
    if(viewportWidth < 768){
document.getElementById("Encabezado").innerHTML = ``;
    }
    else{
        document.getElementById("Encabezado").innerHTML = ``;
    }
}
const modalOverlay = document.getElementById('form-sesion');
function AbrirModalInicioSesion(){
     modalOverlay.classList.add('active', 'animate__fadeIn', 'animate__slow');
     document.body.classList.add('modal-open');
    }
function CerrarModalInicioSesion(){
     modalOverlay.classList.remove('active', 'animate__fadeIn', 'animate__slow');
     document.body.classList.remove('modal-open');
    }


/*
//Listener para el scroll 
document.addEventListener("DOMContentLoaded", ()=>{
    document.addEventListener("scroll",scrollEvento);
})

let lastYPosition = 0; 

function scrollEvento(){
    let currentScrollY = window.scrollY; 
    
    const windowUser = window.innerHeight;
    const windowMasAuto = document.getElementById("Mas-Auto");
    const windowContenedorG = document.getElementById('Contenedor-General-Vehiculos').innerHeight;
    const windowMarcas = document.getElementById('Nuestras-Marcas').innerHeight; 

    console.log(`La pantalla mide ${windowUser} px`);
    console.log(`Mas auto mide ${windowMasAuto} px`);
    console.log(`Contenedor general mide ${windowContenedorG} px`);
    console.log(`Nuestras marcas mide ${windowMarcas} px`);




    if(currentScrollY !== lastYPosition){
         console.log(`El scroll actual es: ${currentScrollY}`);
         
         if (currentScrollY > lastYPosition) {
             console.log("Bajando ↓");
         } else {
             console.log("Subiendo ↑");
         }

         // 3. Actualizamos la "última posición" para la siguiente vez
         lastYPosition = currentScrollY; 
    }
}

// 4. ¡No olvides conectar la función al evento!
window.addEventListener('scroll', scrollEvento); 

*/