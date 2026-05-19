let originalClientData = {};

async function AgregarCliente(){
    let FormaClientes = new FormData();

    Apellidos = `${document.getElementById("Apellido-Paterno").value} ${document.getElementById("Apellido-Materno").value}`;

    FormaClientes.append('Nombre',document.getElementById("Nombre").value);
    FormaClientes.append('Apellidos',Apellidos);
    FormaClientes.append('Colonia',document.getElementById("Colonia").value);
    FormaClientes.append('Calle',document.getElementById("Calle").value);

    FormaClientes.append('Num-Ext',document.getElementById("Num-Ext").value);
    FormaClientes.append('Curp',document.getElementById("Curp").value);
    FormaClientes.append('Telefono',document.getElementById("Telefono").value);
    FormaClientes.append('NombreCompleto',`${FormaClientes.get('Nombre')} ${FormaClientes.get('Apellidos')}`);
    
    if(FormaClientes.get('Telefono').length != 10){
        showToast("El telefono debe tener 10 digitos", 'error'); 
        return;
    }
    
    if(FormaClientes.get('Num-Ext').length == 0 || FormaClientes.get('Num-Ext').length > 5){
        showToast("El numero exterior no puede estar vacio", 'error');
        return;
    }

    fetch(`../Php/Clientes/AgregarClientes.php`,{

        method:'POST',
        body: FormaClientes
    })
    .then(response=>response.json())
    .then( dato=>{
        LimpiarFormularioAgregarCliente();
        cargarTabla();
        showToast(dato.mensaje || dato.error, dato.mensaje ? 'success' : 'error');
        

    }).catch((ex)=>{console.log(ex)});
}
//Ejecuciones del eventos
document.getElementById("return").addEventListener("click",()=>{ window.location.href = "../Paginas/Inicio.php"});

//Limpia el formulario
function LimpiarFormularioAgregarCliente(){
    document.getElementById("Forma-Clientes").reset();
}



//llena tabla de clientes
document.addEventListener("DOMContentLoaded", ()=>{
   cargarTabla();
});

function cargarTabla(){
    const tabla = document.getElementById("Tabla-Clientes");
    tabla.innerHTML=' ';
    fetch(`../Php/Clientes/MostrarClientesDisponibles.php`)
    .then(response=>response.json())
    .then(Datos=>{
        if(Datos.length===0){
       tabla.innerHTML+="<tr<td>No hay clientes disponibles</td>></tr>"
        }
        Datos.forEach(Dato=>{
            tabla.innerHTML+=
            `
            <tr>
            <td>${Dato.IdCliente}</td>
            <td>${Dato.NombreCompleto}</td>
            <td>${Dato.Telefono}</td>
            <td class="tabla-acciones-container">
            <button class="table-action-btn btn-editar" onclick='EditarCliente(${JSON.stringify(Dato)})'  class="Cambio">Editar</button> 
            <button class="delete-btn" onclick="EliminarRegistro(${Dato.IdCliente})"><img src="../Imagenes/Iconos/delete_icon.svg"></button>
            </td>
            </tr>
            `;
        });
    });
}

function EditarCliente(Ec){
    
    //Cambios al titulo
    const h2Title = document.getElementById("form-title");
    h2Title.innerText = "Editar Cliente";
    h2Title.classList.add('animate__animated','animate__fadeIn');
    
    //Cambios al body
    document.body.style.backgroundColor = "#faf7c8ff";

    const camposDeshabilitados = [
        "Nombre",
        "Apellido-Paterno",
        "Apellido-Materno",
        "Curp"
    ];
    camposDeshabilitados.forEach(id => {
        const input = document.getElementById(id);
        input.disabled = true;
        input.style.backgroundColor = "lightgray"; 
    });
    document.querySelectorAll('.btn-editar').forEach(btn => btn.disabled = true);
    document.querySelectorAll('.delete-btn').forEach(btn => btn.disabled = true);
    document.querySelectorAll('.btn-editar').forEach(btn => btn.style.cursor = 'not-allowed');
    document.querySelectorAll('.delete-btn').forEach(btn => btn.style.cursor = 'not-allowed');
    const Apellidos = Ec.Apellidos.split(/\s+/);
    originalClientData = {
        Telefono: Ec.Telefono ? Ec.Telefono.trim() : '',
        Colonia: Ec.Colonia ? Ec.Colonia.trim() : '',
        Calle: Ec.Calle ? Ec.Calle.trim() : '',
        NumExt: Ec.NumExt ? Ec.NumExt.toString().trim() : '' // Convertir a string para trim
    };  
    document.getElementById("Nombre").value = Ec.NombreCliente;
    document.getElementById("Apellido-Paterno").value = Apellidos[0] || '';
    document.getElementById("Apellido-Materno").value = Apellidos[1] || '';
    document.getElementById("Telefono").value = Ec.Telefono;
    document.getElementById("Curp").value = Ec.Curp;
    document.getElementById("Colonia").value = Ec.Colonia;
    document.getElementById("Calle").value = Ec.Calle;
    document.getElementById("Num-Ext").value = Ec.NumExt;
    
    //Contenedor del boton
    const btnBody = document.getElementById("btn-container");
    
    //Limpieza del contenedor
    btnBody.innerHTML = "";
    //Cambio de estilos
    btnBody.className="form-group-btn";
    //Inyeccion de los botones
    btnBody.innerHTML = 
                `               
                <button class="btn btn-cancel" onclick="CancelarEdicion()" id="btnCancelar">Cancelar</button>
                <button class="btn btn-primary" onclick="ConfirmarEdicion(${Ec.IdCliente})" id="btnConfirmarEdicion" type="button">Confirmar Edición</button>
                `;  
    //Definicion de selectores para los botones
    const btnC = document.getElementById('btnCancelar');
    const btnCE = document.getElementById('btnConfirmarEdicion');
    //Animacion para los botones
    btnC.classList.add('animate__animated','animate__fadeIn');
    btnCE.classList.add('animate__animated','animate__fadeIn');

    //Finalizacion de la animacion para ambos botones
    btnC.addEventListener('animationend',function handler(){
        btnC.classList.remove('animate__animated','animate__fadeIn');
        btnC.removeEventListener('animationend',handler)
    },{once:true});
    btnCE.addEventListener('animationend', function handler(){
        btnCE.classList.remove('animate__animated','animate__fadeIn');
        btnCE.removeEventListener('animationend',handler)
    },{once:true});
    
    //Finalizacion de la animacion para el titulo
    h2Title.addEventListener('animationend', function handler() {
    h2Title.classList.remove('animate__animated','animate__fadeIn');
    h2Title.removeEventListener('animationend', handler);
    },{once: true});

}

//Edicion de dato cliente
async function ConfirmarEdicion(Ec){
    
    let formaDatos = new FormData();
    formaDatos.append("Id",Ec);
    formaDatos.append("Telefono",document.getElementById("Telefono").value);
    formaDatos.append("Colonia",document.getElementById("Colonia").value);
    formaDatos.append("Calle",document.getElementById("Calle").value);
    formaDatos.append("NumExt",document.getElementById("Num-Ext").value);
    
    if(formaDatos.get('Telefono').length != 10){
        return showToast("El telefono debe tener 10 digitos", 'error');
    }
    
    if(formaDatos.get('NumExt').length == 0 || formaDatos.get('NumExt').length > 5){
        return showToast("El numero exterior no puede estar vacio", 'error');
    }
   const currentData = {
        Telefono: document.getElementById("Telefono").value.trim(),
        Colonia: document.getElementById("Colonia").value.trim(),
        Calle: document.getElementById("Calle").value.trim(),
        NumExt: document.getElementById("Num-Ext").value.trim() 
    };

    let dataHasChanged = false;

    // Comparamos los cuatro campos editables
    if (originalClientData.Telefono !== currentData.Telefono ||
        originalClientData.Colonia !== currentData.Colonia ||
        originalClientData.Calle !== currentData.Calle ||
        originalClientData.NumExt !== currentData.NumExt) 
    {
        dataHasChanged = true;
    }
    if (!dataHasChanged) {
        showToast("No se han detectado modificaciones en los campos editables.", 'info');
        return;
    }

try {
        const response = await fetch(`../Php/Clientes/EditarClientes.php`,{
            method: 'POST',
            body: formaDatos
        });
        const dato = await response.json();
        showToast(dato.mensaje || dato.error, dato.mensaje ? 'success' : 'error');
        if (dato.mensaje) {
            restaurarPagina();
            cargarTabla();
        }

    } catch(ex){
        console.error("Error de conexión o parseo:", ex);
        showToast(`Error al confirmar la edición: ${ex.message.substring(0, 50)}...`, 'error');
    }
}



function CancelarEdicion(){
    showToast("Se ha cancelado la edición", 'info');
    restaurarPagina();
}

function restaurarPagina(){
    //Cambios al titulo
    const h2Title = document.getElementById("form-title");
    h2Title.innerText = "Registrar Nuevo Cliente";
    h2Title.classList.add('animate__animated','animate__fadeIn');
    
    //Cambios al body
    document.body.style.backgroundColor = "#f0f0f0"

    const camposDeshabilitados = [
        "Nombre",
        "Apellido-Paterno",
        "Apellido-Materno",
        "Telefono",
        "Curp",
        "Colonia",
        "Calle",
        "Num-Ext"
    ];
    camposDeshabilitados.forEach(id => {
        const input = document.getElementById(id);
        input.disabled = false;
        input.style.backgroundColor = "white"; 
        input.value= "";
    });
        
    //Contenedor del boton
    const btnBody = document.getElementById("btn-container");
    //Limpieza del contenedor
    btnBody.innerHTML = "";
    //Cambio de estilos
    btnBody.className = "form-group form-group-full";
    //Inyeccion de input
    btnBody.innerHTML =     
    `
                    <input id="btnRegistrar" type="button" value="Agregar Cliente" class="btn btn-accent" onclick="AgregarCliente()">

    `;
    document.querySelectorAll('.btn-editar').forEach(btn => btn.disabled = false);
    document.querySelectorAll('.delete-btn').forEach(btn => btn.disabled = false);
    document.querySelectorAll('.btn-editar').forEach(btn => btn.style.cursor = 'pointer');
    document.querySelectorAll('.delete-btn').forEach(btn => btn.style.cursor = 'pointer');
    //Definicion de selector para el input de registrar
    const btnR = document.getElementById('btnRegistrar');
    
    //Animacion de entrada para el input 
    btnR.classList.add('animate__animated','animate__fadeIn');
    btnR.addEventListener('animationend',function handler(){
        btnR.classList.remove('animate__animated','animate__fadeIn');
        btnR.removeEventListener('animationend',handler)
    },{once:true});
    h2Title.addEventListener('animationend', function handler() {
    h2Title.classList.remove('animate__animated','animate__fadeIn');
    h2Title.removeEventListener('animationend', handler);
    },{once: true});
}
//Eliminamos del registro 
async function EliminarRegistro(R){
    const Confirmacion = await customConfirm("¿Está seguro de eliminar este registro?");
    
    if(Confirmacion){
        let formaFolio = new FormData();
        formaFolio.append("ID",parseInt(R));
    
        fetch(`../Php/Clientes/EliminarClientes.php`,{
        method: "POST",
        body: formaFolio
        })
        .then(response=>response.json())
        .then(Datos=>{
            showToast(Datos.mensaje || Datos.error, Datos.mensaje ? 'success' : 'error');
            cargarTabla();
        })
        .catch(()=> {
            showToast(`Error al eliminar el registro`, 'error');
        });
    }
    else{
           showToast("Se ha cancelado el proceso", 'info');
        }
}
