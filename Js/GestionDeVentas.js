const comprobanteNav = document.getElementById('comprobante-nav'); // Nuevo selector para el contenedor de botones
let DatosComprobantes = []; // Nueva variable global para los datos de navegación

//Muestra el comprobante individual correspondiente al índice.
 function showComprobante(index) {
    // Usa la nueva variable global DatosComprobantes
    if (index >= 0 && index < DatosComprobantes.length) { 
        const venta = DatosComprobantes[index]; 
        const html = generateComprobanteHTML(venta); 
        
        comprobanteBody.innerHTML = html;
        
        // Actualiza el estado 'active' de los botones de navegación
        document.querySelectorAll('.nav-comprobante-btn').forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
        });
    }
}

// Genera los botones numerados de navegación.
function createComprobanteNavigation() {
    comprobanteNav.innerHTML = ''; // Limpia el área de botones
    DatosComprobantes.forEach((_, index) => { // Usa la nueva variable global
        const btn = document.createElement('button');
        btn.textContent = (index + 1).toString();
        btn.className = 'nav-comprobante-btn';
        
        btn.onclick = () => showComprobante(index); 

        if (index === 0) {
            btn.classList.add('active'); 
        }
        comprobanteNav.appendChild(btn);
    });
}











//Se agregan las marcas al select de Marcas
document.addEventListener('DOMContentLoaded', () => {
    let SelectMarca = document.getElementById('Marcas');
    const Marcas = ["Toyota","Ford","Nissan","Dodge","Honda"];
    Marcas.forEach(marca => {
        let option = document.createElement('option');
        option.value = marca;
        option.textContent = marca;
        SelectMarca.appendChild(option);
    })
});
//Se agregan los metodos de pago al select de Metodo de Pago
document.addEventListener('DOMContentLoaded', () => {
    let SelectMetodoPago = document.getElementById('MetodoPago');
    const MetodosPago = ["Efectivo","Tarjeta de Credito","Tarjeta de Debito"];
    SelectMetodoPago.innerHTML = '<option disabled value="" selected>Seleccione el metodo de pago</option>'
    MetodosPago.forEach(metodo => {
        let option = document.createElement('option');
        option.value = metodo;
        option.textContent = metodo;
        SelectMetodoPago.appendChild(option);
    });
});

//Evento DOMContentLoaded para cargar los modelos de la marca seleccionada al cargar la pagina
document.addEventListener("DOMContentLoaded", ()=>{
    let marca = document.getElementById("Marcas").value;
    let modelosSelect = document.getElementById("Modelo");
    modelosSelect.innerHTML = '<option value="" disabled selected>Seleccione un modelo</option>';


    fetch(`../Php/GestionDeVentas/ObtenerModelos.php?marca=${marca}`)
    .then(response => response.json())
    .then(data => {
        data.forEach(Dato => {
            let option = document.createElement('option');
            option.value = Dato.Modelo;
            option.textContent = Dato.Modelo;
            modelosSelect.appendChild(option);
        });

    }).catch(error => console.log('Error:', error));
});


//Evento de cambiar para obtener los modelos segun la marca seleccionada
document.getElementById("Marcas").addEventListener("change", ()=>{
    let marca = document.getElementById("Marcas").value;
    let modelosSelect = document.getElementById("Modelo");
    modelosSelect.innerHTML = '<option value="" disabled selected>Seleccione un modelo</option>';


    fetch(`../Php/GestionDeVentas/ObtenerModelos.php?marca=${marca}`)
    .then(response => response.json())
    .then(data => {
        data.forEach(Dato => {
            let option = document.createElement('option');
            option.value = Dato.Modelo;
            option.textContent = Dato.Modelo;
            modelosSelect.appendChild(option);
        });
    }).catch(error => console.log('Error:', error));
});


//Evento de cambiar para obtener el precio segun el modelo seleccionado
document.getElementById("Modelo").addEventListener("change", ()=>{
    let modelo = document.getElementById("Modelo").value;

    fetch(`../Php/GestionDeVentas/ObtenerPrecio.php?modelo=${modelo}`)
    .then(response => response.json())
    .then(data => {
        document.getElementById("PrecioFinal").value = data[0].Precio;
    }).catch(error => console.log('Error:', error));
});

//Evento para obtener clientes
document.addEventListener("DOMContentLoaded", ()=>{
    let clientesSelect = document.getElementById("Cliente");
    clientesSelect.innerHTML = '<option value="" disabled selected>Seleccione un cliente</option>';
    fetch(`../Php/GestionDeVentas/ObtenerClientes.php`)
    .then(response => response.json())
    .then(data => {
        data.forEach(Dato => {
            let option = document.createElement('option');
            option.value = Dato.NombreCompleto;
            option.textContent = Dato.NombreCompleto;;
            clientesSelect.appendChild(option);
        });
    }).catch(error => console.log('Error:', error));
});

//Evento Metodo de pago
document.getElementById("MetodoPago").addEventListener('change',()=>{
    let metodoPago = document.getElementById("MetodoPago").value;
    let contenedor = document.getElementById("Contenedor-MetodoPago");
    contenedor.innerHTML = "";

    switch(metodoPago){
        case 'Efectivo':

            let input = document.createElement("input");
            input.placeholder = "ejem. $100";
            input.id = "Monto";
            input.type = "text";
            input.addEventListener("input",(e)=>{ e.target.value = e.target.value.replace(/[^0-9]/g, '');});
            contenedor.appendChild(input);
            break;

        case 'Tarjeta de Credito':
            let NumeroTarjeta = document.createElement("input");
            NumeroTarjeta.placeholder = "ejem: 4015656546";
            NumeroTarjeta.id = "Numero-Tarjeta-Credito";
            NumeroTarjeta.type = "text";
            NumeroTarjeta.addEventListener("input",(e)=>{ e.target.value = e.target.value.replace(/[^0-9]/g, '');});
            NumeroTarjeta.maxLength = 16;
            contenedor.appendChild(NumeroTarjeta)

            let NombreTitular = document.createElement("input");
            NombreTitular.placeholder = "ejem. Emmanuel Blanco Samaniego"
            NombreTitular.id = "Nombre-Titular-Credito";
            contenedor.appendChild(NombreTitular);
            break;

        case 'Tarjeta de Debito':
            let NumeroTarjeta2 = document.createElement("input");
            NumeroTarjeta2.placeholder = "ejem: 4015656546";
            NumeroTarjeta2.id = "Numero-Tarjeta-Debito";
            NumeroTarjeta2.type = "text";
            NumeroTarjeta2.addEventListener("input",(e)=>{ e.target.value = e.target.value.replace(/[^0-9]/g, '');});
            NumeroTarjeta2.maxLength = 16;
            contenedor.appendChild(NumeroTarjeta2)

            let NombreTitular2 = document.createElement("input");
            NombreTitular2.placeholder = "ejem. Emmanuel Blanco Samaniego"
            NombreTitular2.id = "Nombre-Titular-Debito";
            contenedor.appendChild(NombreTitular2);
            break;

        default:
            return;
    }
});

//Registrar Venta
function RegistrarVenta(){
    let FormaVentaVendida = new FormData();
    
    FormaVentaVendida.append("Marca", document.getElementById("Marcas").value);
    
    if(isNaN(document.getElementById("Modelo").value)){
        FormaVentaVendida.append("Modelo",document.getElementById("Modelo").value);
    }
    else{
        showToast("Seleccione un modelo","info");
        return;
    }

    if(isNaN(document.getElementById("Cliente").value)){
        FormaVentaVendida.append("Cliente",document.getElementById("Cliente").value);
    }
    else{
        showToast("Seleccione un cliente","info");
        return;
    }
    
    if(isNaN(document.getElementById("Fecha").value)){
        FormaVentaVendida.append("Fecha", document.getElementById("Fecha").value)
        
    }else{
        showToast("Seleccione la fecha","info");
        return;
    }

    if(isNaN(document.getElementById("MetodoPago").value)){
        FormaVentaVendida.append("MetodoPago", document.getElementById("MetodoPago").value);
    }
    else{
        showToast("Seleccione un metodo de pago","info");
        return;
    }


    switch(FormaVentaVendida.get("MetodoPago")){
        case 'Efectivo':
            FormaVentaVendida.append("Monto",document.getElementById("Monto").value)
            break;

        case 'Tarjeta de Credito':
            FormaVentaVendida.append("Numero-Tarjeta-Credito",document.getElementById("Numero-Tarjeta-Credito").value)
            FormaVentaVendida.append("Nombre-Titular-Credito",document.getElementById("Nombre-Titular-Credito").value)
            break;

        case 'Tarjeta de Debito':
            FormaVentaVendida.append("Numero-Tarjeta-Debito",document.getElementById("Numero-Tarjeta-Debito").value)
            FormaVentaVendida.append("Nombre-Titular-Debito",document.getElementById("Nombre-Titular-Debito").value)
            break;


        default:
            break;
    }

    fetch(`../Php/GestionDeVentas/RegistrarVenta.php`,{
        method: "POST",
        body: FormaVentaVendida,
    })    .then(response=>response.json())
    .then(dato=>{
       showToast(dato.mensaje || dato.error, dato.mensaje ? 'success' : 'error');

    LimpiarFormularioAgregarAuto();
    crearEstructuraTablaHistorial();
    CargarDatosVentas();
    })
    .catch((ex)=>{console.log(ex)});

}


//Tabla historial ventas
function CargarDatosVentas(){
    let Filtrado = document.getElementById("Filtrar").value;
    fetch(`../Php/GestionDeVentas/HistorialVentas.php?Filtrado=${Filtrado}`)
    .then(Response=>Response.json())
    .then(Data=>{
        let Tabla = document.getElementById("Tabla-Historial-Ventas");
        Data.forEach(dato=>{
            Tabla.innerHTML += `<tr><td>${dato.Folio}</td>  <td>${dato.Fecha}</td> <td>${dato.Marca}</td> <td>${dato.Modelo}</td> <td>${dato.NombreCompleto}</td> <td>${formatCurrency(parseInt(dato.Precio))}</td>     </tr>`;
        });
    })
    .catch(ex=>{console.log(ex)});
};

//Filtro para cambiar el acomodo de datos
document.getElementById("Filtrar").addEventListener("change",()=>{
    crearEstructuraTablaHistorial();
    CargarDatosVentas();
});


//Funcion cancelar registro
function LimpiarFormularioAgregarAuto(){
    //Limpiar los campos del formulario
   
    document.getElementById("Marcas").selectedIndex = 0;
    document.getElementById("Modelo").selectedIndex = 0;
    document.getElementById("Cliente").selectedIndex = 0;
    document.getElementById("Fecha").value = "";
    document.getElementById("MetodoPago").selectedIndex = 0;
    document.getElementById("Contenedor-MetodoPago").innerHTML = "";
}
function cancelarRegistro(){
    showToast("Se ha cancelado el registro.","info");
    LimpiarFormularioAgregarAuto();
}
//A partir de aqui es donde se programa el boton de comprobante

document.getElementById("Comprobante-btn").addEventListener("click", () => {
    // Comprueba si los checkbox existen en la tabla
    if (!(document.querySelectorAll('.comprobante-check').length === 0)) {
        

        // Comprueba si hay minimo un checkbox seleccionado
        if (document.querySelectorAll('.comprobante-check:checked').length === 0) {
            // No hay ningun checkbox seleccionado
            showToast("Seleccione al menos una venta para generar el comprobante.","info");
            return;
            
        } else {
            // Al menos un checkbox seleccionado
            document.body.style.backgroundColor = "#f0f0f0";
            showToast("La operación se ha realizado con éxito.","success");
            GenerarComprobante();
            crearEstructuraTablaHistorial();
            CargarDatosVentas();
            restaurarPagina();
            // CORRECCIÓN: Buscamos el botón Cancelar antes de intentar eliminarlo (si ya se había creado en un ciclo anterior)
            const btnCancelarExistente = document.getElementById('Cancelar-btn');
            if (btnCancelarExistente) {
                btnCancelarExistente.remove(); 
            }
        }
    } else {
        // --- MODO: CREAR CHECKBOXES Y BOTÓN CANCELAR ---
        showToast("Seleccione las ventas para generar el comprobante.","info");    
        // Se cambia el color de fondo para indicar que se esta en modo generar comprobante
        document.body.style.backgroundColor = "#faf7c8ff";

        const contenedor = document.getElementById('btn-container');
        const registroForm = document.getElementById('Registro-Venta-Section');
        registroForm.classList.add('animate__animated','animate__fadeOutUp', 'animate__fast');

        registroForm.addEventListener('animationend', function handler(){
        registroForm.style.display = "none";
        registroForm.classList.remove('animate__animated', 'animate__fadeOutUp', 'animate__fast');
        registroForm.removeEventListener('animationend',handler)
        },{once: true});    

        const historialVentas = document.getElementById('table-container');
        historialVentas.style.maxHeight = "100%";

        let btnCancelar = document.createElement('input'); // Usamos un nombre de variable descriptivo
        btnCancelar.type = 'button';
        btnCancelar.id = 'Cancelar-btn';
        btnCancelar.className = 'btn btn-cancel';
        btnCancelar.value = 'Cancelar'; // Usamos 'value' para input type="button"

        // CORRECCIÓN CLAVE: Asignamos el listener INMEDIATAMENTE después de crearlo
        btnCancelar.addEventListener('click', () => {
            showToast("Operación cancelada.","info");
            // Restablece el color de fondo original
            document.body.style.backgroundColor = "#f0f0f0";
            crearEstructuraTablaHistorial();
            CargarDatosVentas();
            restaurarPagina();
            btnCancelar.remove(); // Elimina el botón 'Cancelar' después de usarlo
        });
        
        // Agregamos el botón al DOM
        contenedor.appendChild(btnCancelar);

        // Vuelve a crear la tabla con los datos y checkboxes 
        recrearEstructuraTablaHistorial();
        AgregarDatos();
    }
});

function restaurarPagina(){
        const registroForm = document.getElementById('Registro-Venta-Section');
        registroForm.style.display = "block";
        registroForm.classList.add('animate__animated','animate__fadeInDown', 'animate__fast');

        registroForm.addEventListener('animationend', function handler(){
        registroForm.classList.remove('animate__animated','animate__fadeInDown', 'animate__fast');
        registroForm.removeEventListener('animationend',handler)
        },{once: true});    

        const historialVentas = document.getElementById('table-container');
        historialVentas.style.maxHeight = "500px";

}


//Este listener crea la estructura de la tabla al cargar la pagina
// 1. Esperamos a que el HTML (DOM) esté completamente cargado y listo
document.addEventListener('DOMContentLoaded', function() {
    
    // 2. Llamamos a la función que CREA la estructura de la tabla
    crearEstructuraTablaHistorial();
    CargarDatosVentas();
});


//Crea la tabla desde cero
function crearEstructuraTablaHistorial() {
    document.getElementById('table-container').innerHTML = "";

    // Obtenemos el div contenedor que dejamos en el HTML
    const contenedor = document.getElementById('table-container');

    // Creamos los elementos de la tabla
    let tabla         = document.createElement('table');
    let thead         = document.createElement('thead');
    let trEncabezado  = document.createElement('tr');
    
    // Configuramos la tabla
    tabla.id = 'Tabla-Historial-Ventas'; // Le damos el ID que tenía antes

    // Array con los nombres de los encabezados
    const encabezados = ['Folio', 'Fecha', 'Marca', 'Modelo', 'Cliente', 'Precio'];

    // Creamos un <th> por cada nombre en el array
    encabezados.forEach(function(texto) {
        let th = document.createElement('th');
        th.textContent = texto; // Usar textContent es más seguro que innerHTML
        trEncabezado.appendChild(th);
    });

    // "Armamos" la tabla
    thead.appendChild(trEncabezado);
    tabla.appendChild(thead);
    
    // Creamos el tbody vacío donde irán los datos
    let tbody = document.createElement('tbody');
    tbody.id = 'cuerpo-tabla-historial'; // Un ID para llenarlo después
    tabla.appendChild(tbody);

    // La pegamos en la pagina
    contenedor.appendChild(tabla);
}
//Funcion para recrear la tabla con checkboxes
function recrearEstructuraTablaHistorial() {
   
    document.getElementById('table-container').innerHTML = "";
    

    // Obtenemos el div contenedor que dejamos en el HTML
    const contenedor = document.getElementById('table-container');

    // Creamos los elementos de la tabla
    let tabla         = document.createElement('table');
    let thead         = document.createElement('thead');
    let trEncabezado  = document.createElement('tr');
    
    // Configuramos la tabla
    tabla.id = 'Tabla-Historial-Ventas'; // Le damos el ID que tenía antes

    // Array con los nombres de los encabezados
    const encabezados = ['Seleccionar','Folio', 'Fecha', 'Marca', 'Modelo', 'Cliente', 'Precio'];

    // Creamos un <th> por cada nombre en el array
    encabezados.forEach(function(texto) {
        let th = document.createElement('th');
        th.textContent = texto; // Usar textContent es más seguro que innerHTML
        trEncabezado.appendChild(th);
    });

    // "Armamos" la tabla
    thead.appendChild(trEncabezado);
    tabla.appendChild(thead);
    
    // Creamos el tbody vacío donde irán los datos
    let tbody = document.createElement('tbody');
    tbody.id = 'cuerpo-tabla-historial'; // Un ID para llenarlo después
    tabla.appendChild(tbody);

    // ¡La "pegamos" en la página!
    contenedor.appendChild(tabla);
}

//Funcion para agregar nuevamente los datos pero ahora con checkboxes
function AgregarDatos() {
    let Filtrado = document.getElementById("Filtrar").value;
    fetch(`../Php/GestionDeVentas/HistorialVentas.php?Filtrado=${Filtrado}`)
    .then(Response=>Response.json())
    .then(Data=>{
        let Tabla = document.getElementById("Tabla-Historial-Ventas");
        Data.forEach(dato=>{
            Tabla.innerHTML += `<tr><td> <input type="checkbox" class="comprobante-check" value="${dato.Folio}"></td> <td>${dato.Folio}</td>  <td>${dato.Fecha}</td> <td>${dato.Marca}</td> <td>${dato.Modelo}</td> <td>${dato.NombreCompleto}</td> <td>${dato.Precio}</td>     </tr>`;
        });
    })
    .catch(ex=>{console.log(ex)});
};




//A partir de aqui se genera el comprobante (Simulado)

/**
 * Función que abre el modal.
 */
function openComprobanteModal() {
    modalOverlay.classList.add('active');
    document.body.classList.add('modal-open');
}

/**
 * Función que cierra el modal.
 */
function closeComprobanteModal() {
    modalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function esperarCierreModal() {
    return new Promise(resolve => {

        const checkInterval = setInterval(() => {
            if (!modalOverlay.classList.contains('active')) {
                clearInterval(checkInterval);
                resolve();
            }
        }, 100);

    });
}




/**
 * Función que genera el contenido HTML del comprobante.
 * @param {object} venta - Objeto de datos de la venta.
 */
function generateComprobanteHTML(venta) {
    const subtotal = venta.Precio / 1.16; // Asume 16% IVA
    const iva = venta.Precio - subtotal;
    
    return `
        <style>
            .receipt-line { display: flex; justify-content: space-between; margin-bottom: 5px; }
            .receipt-line span:first-child { font-weight: 500; color: #555; }
            .receipt-line span:last-child { font-weight: 700; color: #333; }
            .receipt-divider { border-top: 1px dashed #ccc; margin: 15px 0; }
            .receipt-total { font-size: 1.2rem; background-color: #f0f0f0; padding: 10px; border-radius: 5px; }
        </style>

        <div style="text-align: center; margin-bottom: 25px;">
            <p style="font-weight: bold; color: #0A2E5E; margin: 0;">Naconuel S.A. de C.V.</p>
        </div>

        <div style="font-size: 0.95rem;">
            <div class="receipt-line">
                <span>Folio de Venta:</span>
                <span>${venta.Folio}</span>
            </div>
            <div class="receipt-line">
                <span>Fecha:</span>
                <span>${venta.Fecha}</span>
            </div>
        </div>

        <div class="receipt-divider"></div>

        <div style="font-size: 0.95rem; margin-bottom: 20px;">
            <p style="font-weight: bold; margin-bottom: 10px; color: #0A2E5E;">Detalle del Vehículo:</p>
            <div class="receipt-line">
                <span>Cliente:</span>
                <span>${venta.NombreCompleto}</span>
            </div>
            <div class="receipt-line">
                <span>Marca y Modelo:</span>
                <span>${venta.Marca} ${venta.Modelo}</span>
            </div>
            <div class="receipt-line">
                <span>Precio Unitario:</span>
                <span>${formatCurrency(parseInt(venta.Precio))}</span>
            </div>
        </div>

        <div class="receipt-divider"></div>

        <div style="font-size: 0.95rem;">
            <div class="receipt-line">
                <span>Subtotal (sin IVA):</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>
            <div class="receipt-line">
                <span>IVA (16%):</span>
                <span>${formatCurrency(iva)}</span>
            </div>
            <div class="receipt-total receipt-line" style="margin-top: 15px;">
                <span>TOTAL FINAL:</span>
                <span>${formatCurrency(parseInt(venta.Precio))}</span>
            </div>
            
        </div>
    `;
}

//Función principal llamada por el botón "Generar Comprobante".

async function GenerarComprobante() {

    let VentasSeleccionadas = document.querySelectorAll('.comprobante-check');
    let FolioVentasSeleccionadas = [];

    VentasSeleccionadas.forEach(VS =>{
        if(VS.checked){
            FolioVentasSeleccionadas.push(parseInt(VS.value));
        }
    });


    let DatosVentasImprimir = [];
    try{
        let Filtrado = document.getElementById("Filtrar").value;
        const response = await fetch(`../Php/GestionDeVentas/HistorialVentas.php?Filtrado=${Filtrado}`);

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
        }

        const Data = await response.json()

        Data.forEach(dato=>{

            for(let x = 0; x<FolioVentasSeleccionadas.length;x++){


                if(FolioVentasSeleccionadas[x] === dato.Folio){
                    DatosVentasImprimir.push(dato);
                    break;
                }
            }

        });

        // ... (Despues de donde terminan de llenar tu array local DatosVentasImprimir) ...
        // 1. CARGAMOS los datos filtrados en la variable global para la navegación

        DatosComprobantes = DatosVentasImprimir; 
        // 2. VERIFICAMOS si hay datos para mostrar
        if (DatosComprobantes.length === 0) {
            comprobanteBody.innerHTML = '<p style="color: red; text-align: center;">No se encontraron los detalles de las ventas seleccionadas.</p>';
            openComprobanteModal();
            return;
        }

        // Generar la navegación con botones (1, 2, 3...)
        createComprobanteNavigation();

        // Mostrar solo el primer comprobante
        showComprobante(0); 

        // Abrir el modal una única vez
        openComprobanteModal();
       
    }
    catch(ex){
        console.log(ex);
    }
}


const tablaBody = document.querySelector('#Tabla-Historial-Ventas tbody');
const filtroSelect = document.getElementById('Filtrar');
const comprobanteBody = document.getElementById('comprobante-body');
const modalOverlay = document.getElementById('comprobante-modal');


//Función auxiliar para dar formato de moneda.
function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}