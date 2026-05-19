// Función auxiliar para moneda (se mantiene igual)
function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}

// --- Cartas NISSAN ---
document.addEventListener("DOMContentLoaded", () => {
    // Usamos ruta relativa ../Php para que funcione en InfinityFree
    fetch(`../Php/Marcas/ObtenerMarcas.php?Marca=Nissan`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0){
            // showToast("No hay vehiculos disponibles","error"); 
            return;
        }

        const contenedor = document.getElementById("Contenedor-Nissan");
        let contenidoHTML = ""; // Variable temporal para guardar el diseño

        Datos.forEach(element => {
            // CORRECCIÓN DE IMAGEN: Agregamos la cabecera para leer el Binario/Base64
            let imgData = "data:image/jpeg;base64," + element.Imagen;

            // Tu HTML EXACTO (sin márgenes extra ni cambios)
            contenidoHTML += `
                <div class="card" style="width: 18rem;">
                    <img src="${imgData}" class="card-img-top" alt="${element.Modelo}">
                    <div class="card-body">
                        <h5 class="card-title">${element.Marca} ${element.Modelo}</h5>
                        <p class="card-text">Precio: ${formatCurrency(parseInt(element.Precio))}</p>
                        <p class="card-text">Estado: ${(element.Estado)? "Nuevo":"Usado"}</p>
                        <p class="card-text">Año: ${element.Año}</p>
                    </div>
                </div>`;
        });

        // Pintamos todo de una sola vez (esto arregla la lentitud sin romper el diseño)
        contenedor.innerHTML = contenidoHTML;

    }).catch((ex)=>{console.log(ex)});
});

// --- Cartas TOYOTA ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Marcas/ObtenerMarcas.php?Marca=Toyota`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const contenedor = document.getElementById("Contenedor-Toyota");
        let contenidoHTML = "";

        Datos.forEach(element => {
            let imgData = "data:image/jpeg;base64," + element.Imagen;
            contenidoHTML += `
                <div class="card" style="width: 18rem;">
                    <img src="${imgData}" class="card-img-top" alt="${element.Modelo}">
                    <div class="card-body">
                        <h5 class="card-title">${element.Marca} ${element.Modelo}</h5>
                        <p class="card-text">Precio: ${formatCurrency(parseInt(element.Precio))}</p>
                        <p class="card-text">Estado: ${(element.Estado)? "Nuevo":"Usado"}</p>
                        <p class="card-text">Año: ${element.Año}</p>
                    </div>
                </div>`;
        });
        contenedor.innerHTML = contenidoHTML;

    }).catch((ex)=>{console.log(ex)});
});

// --- Cartas DODGE ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Marcas/ObtenerMarcas.php?Marca=Dodge`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const contenedor = document.getElementById("Contenedor-Dodge");
        let contenidoHTML = "";

        Datos.forEach(element => {
            let imgData = "data:image/jpeg;base64," + element.Imagen;
            contenidoHTML += `
                <div class="card" style="width: 18rem;">
                    <img src="${imgData}" class="card-img-top" alt="${element.Modelo}">
                    <div class="card-body">
                        <h5 class="card-title">${element.Marca} ${element.Modelo}</h5>
                        <p class="card-text">Precio: ${formatCurrency(parseInt(element.Precio))}</p>
                        <p class="card-text">Estado: ${(element.Estado)? "Nuevo":"Usado"}</p>
                        <p class="card-text">Año: ${element.Año}</p>
                    </div>
                </div>`;
        });
        contenedor.innerHTML = contenidoHTML;

    }).catch((ex)=>{console.log(ex)});
});

// --- Cartas HONDA ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Marcas/ObtenerMarcas.php?Marca=Honda`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const contenedor = document.getElementById("Contenedor-Honda");
        let contenidoHTML = "";

        Datos.forEach(element => {
            let imgData = "data:image/jpeg;base64," + element.Imagen;
            contenidoHTML += `
                <div class="card" style="width: 18rem;">
                    <img src="${imgData}" class="card-img-top" alt="${element.Modelo}">
                    <div class="card-body">
                        <h5 class="card-title">${element.Marca} ${element.Modelo}</h5>
                        <p class="card-text">Precio: ${formatCurrency(parseInt(element.Precio))}</p>
                        <p class="card-text">Estado: ${(element.Estado)? "Nuevo":"Usado"}</p>
                        <p class="card-text">Año: ${element.Año}</p>
                    </div>
                </div>`;
        });
        contenedor.innerHTML = contenidoHTML;

    }).catch((ex)=>{console.log(ex)});
});

// --- Cartas FORD ---
document.addEventListener("DOMContentLoaded", () => {
    fetch(`../Php/Marcas/ObtenerMarcas.php?Marca=Ford`)
    .then(response => response.json())
    .then(Datos => {
        if(Datos.length === 0) return;

        const contenedor = document.getElementById("Contenedor-Ford");
        let contenidoHTML = "";

        Datos.forEach(element => {
            let imgData = "data:image/jpeg;base64," + element.Imagen;
            contenidoHTML += `
                <div class="card" style="width: 18rem;">
                    <img src="${imgData}" class="card-img-top" alt="${element.Modelo}">
                    <div class="card-body">
                        <h5 class="card-title">${element.Marca} ${element.Modelo}</h5>
                        <p class="card-text">Precio: ${formatCurrency(parseInt(element.Precio))}</p>
                        <p class="card-text">Estado: ${(element.Estado)? "Nuevo":"Usado"}</p>
                        <p class="card-text">Año: ${element.Año}</p>
                    </div>
                </div>`;
        });
        contenedor.innerHTML = contenidoHTML;

    }).catch((ex)=>{console.log(ex)});
});
//Función auxiliar para dar formato de moneda.
function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}


document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.aside-link');
    const sections = document.querySelectorAll('.marca-titulo'); 
  
    const HEADER_OFFSET = 120; 

    function setActiveLink() {
        let currentSectionId = '';
  
        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            
            const rect = section.getBoundingClientRect();
            
            if (rect.top <= HEADER_OFFSET) {
                currentSectionId = section.id;
                break; 
            }
        }
       
        if (!currentSectionId && sections.length > 0) {
            currentSectionId = sections[0].id;
        }


        
        links.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    
    setActiveLink();
    
    
    window.addEventListener('scroll', setActiveLink);
    
   
    links.forEach(link => {
        link.addEventListener('click', () => {
           
            setTimeout(setActiveLink, 100); 
        });
    });
});

