const SelectMarca = document.getElementById("Marca");
const selectModelo = document.getElementById("Modelo");
selectModelo.style.backgroundColor = "lightgray";
selectModelo.disabled = true;
SelectMarca.style.backgroundColor = "lightgray";
SelectMarca.disabled = true;


//Evento para obtener clientes
document.addEventListener("DOMContentLoaded", ()=>{
    let clientesSelect = document.getElementById("Cliente");
    clientesSelect.innerHTML = '<option value="" disabled selected>Seleccione un cliente</option>';
    SelectMarca.innerHTML ='<option value="" disabled selected>Seleccione un modelo</option>';
    selectModelo.innerHTML = '<option value="" disabled selected>Seleccione un modelo</option>';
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


//Seleccionar un cliente y desliza sus marcas compradas de autos
document.getElementById("Cliente").addEventListener("change",()=>{
    let cliente = document.getElementById("Cliente").value;

    SelectMarca.disabled = false;
    SelectMarca.style.backgroundColor = "#f8f9fa";
    SelectMarca.innerHTML ='<option value="" disabled selected>Seleccione un modelo</option>';
    

    fetch(`../Php/Mecanica/ObtenerVehiculoMarca.php?Cliente=${cliente}`)
    .then(response=>response.json())
    .then(datos=>{
        datos.forEach(dato=>{
            let opcion = document.createElement("option");
            opcion.value = dato.Marca;
            opcion.textContent = dato.Marca;
            SelectMarca.appendChild(opcion);
        });

        })

        
    .catch(ex=>{console.log(ex)});

    if(SelectMarca.selectedIndex === 0){
    selectModelo.innerHTML = '<option value="" disabled selected>Seleccione un modelo</option>';
    selectModelo.style.backgroundColor = "lightgray";
    selectModelo.disabled = true;
    return;
    }
})

//Desliza los modelos cada que una marca se seleccione
document.getElementById("Marca").addEventListener("change", ()=>{
    
    const Clientes =  {
        Cliente: document.getElementById("Cliente").value,
        Marca: document.getElementById("Marca").value
    }

    const parametros = new URLSearchParams(Clientes);


    selectModelo.disabled = false;
    selectModelo.style.backgroundColor = "#f8f9fa";
    selectModelo.innerHTML = '<option value="" disabled selected>Seleccione un modelo</option>';
   

    fetch(`../Php/Mecanica/ObtenerVehiculoModelo.php?${parametros}`)
    .then(response=>response.json())
    .then(datos=>{
        datos.forEach(dato=>{
            let opcion = document.createElement("option");
            opcion.value = dato.Modelo;
            opcion.textContent = dato.Modelo;
            selectModelo.appendChild(opcion);
        });
        })
        .catch(ex=>{console.log(ex)});

});


//Funcion que hace el registro de reparacion
function RegistrarReparacion(){
    let RegistrarReparacion = new FormData();

    RegistrarReparacion.append("Proceso",1);
    RegistrarReparacion.append("Cliente",document.getElementById("Cliente").value);
    RegistrarReparacion.append("Marca",document.getElementById("Marca").value);
    RegistrarReparacion.append("Modelo",document.getElementById("Modelo").value);
    RegistrarReparacion.append("FechaEntrada",document.getElementById("Fecha-Entrada").value);
    RegistrarReparacion.append("FechaSalida",document.getElementById("Fecha-Salida").value);
    RegistrarReparacion.append("ProblemaReportado",document.getElementById("Problema").value);
    RegistrarReparacion.append("DiagnosticoInicial",document.getElementById("Diagnostico-Mecanico").value);


    if(new Date(RegistrarReparacion.get("FechaEntrada"))>new Date(RegistrarReparacion.get("FechaSalida"))){
        showToast("La fecha de salida no puede ser antes que la de entrada","error");
        return;
    }

    if(!isNaN(RegistrarReparacion.get("Cliente"))){
        showToast("Necesita seleccionar un cliente","error");
        return;
    }
    if(!isNaN(RegistrarReparacion.get("FechaEntrada"))){
        showToast("Necesita seleccionar una fecha de entrada","error");
        return;
    }
    if(!isNaN(RegistrarReparacion.get("FechaSalida"))){
        showToast("Necesita seleccionar una fecha de salida","error");
        return;
    }
    if(!isNaN(RegistrarReparacion.get("ProblemaReportado"))){
        showToast("Necesita escribir el problema reportado","error");
        return;
    }
    if(!isNaN(RegistrarReparacion.get("DiagnosticoInicial"))){
        showToast("Necesita escribir un diagnostico inicial","error");
        return;
    }
    fetch(`../Php/Mecanica/RegistrarReparacion.php`,{
        method: "POST",
        body: RegistrarReparacion,
    })
    .then(response=>response.json())
    .then(dato=>{
        showToast(dato.mensaje || dato.error, dato.mensaje ? 'success' : 'error'); 
        limpiarTablas();
        ObtenerVehiculosCompletados();
        ObtenerVehiculosEnProceso();
        LimpiarFormulario();

    })
    .catch((ex)=>{console.log(ex)});
}

//Se obtiene los vehiculos que se necesita reparacion o estan en proceso
document.addEventListener("DOMContentLoaded",()=>{
    ObtenerVehiculosEnProceso();
});
function ObtenerVehiculosEnProceso(){
   
fetch(`../Php/Mecanica/ObtenerVehiculoReparacion.php`)
    .then(response=>response.json())
    .then(Datos=>{
        Datos.forEach(datos=>{
            document.getElementById("Tabla-Vehiculos-Reparaciones-body").innerHTML += 
            `
            <tr>     
            <td>  ${datos.IdVehiculoReparacion} </td>  
            <td> ${datos.Marca} | ${datos.Modelo} </td>  
            <td>${datos.NombreCompleto} </td> <td>${datos.FechaEntrada}</td> 
            <td>En proceso</td> 
            <td> <button class="table-action-btn btn-completar" onclick="CompletarProceso(${datos.IdVehiculoReparacion})"  class="Cambio">Completar</button> <button class="delete-btn-flotante " onclick="EliminarRegistro(${datos.IdVehiculoReparacion})"><img src="../Imagenes/Iconos/delete_icon.svg"></button></td> 
            
            </tr>
            `
        })
    })
    .catch(ex=>{console.log(ex);});
}
//Eliminamos del registro 
async function EliminarRegistro(R){
    let Confirmacion = await customConfirm("Estas seguro de eliminar este registro? ");
    
    if(Confirmacion){
        let formaFolio = new FormData();
        formaFolio.append("ID",parseInt(R));

        fetch(`../Php/Mecanica/EliminarRegistro.php`,{
        method: "POST",
        body: formaFolio
        })
        .then(response=>response.json())
        .then(  Datos=>{
          showToast(Datos.mensaje || Datos.error, Datos.mensaje ? 'success' : 'error'); 
            limpiarTablas();
            ObtenerVehiculosCompletados();
            ObtenerVehiculosEnProceso();
        })
        .catch();
    }
    else{
        showToast("Se ha cancelado el proceso","info");
    }
}


async function CompletarProceso(a){
    let Confirmacion = await customConfirm("Estas seguro de completar el proceso? ");
    
    if(Confirmacion){
        let formaFolio = new FormData();
        formaFolio.append("ID",parseInt(a));

        fetch(`../Php/Mecanica/CompletarProceso.php`,{
        method: "POST",
        body: formaFolio
        })
        .then(response=>response.json())
        .then(  Datos=>{
            showToast(Datos.mensaje || Datos.error, Datos.mensaje ? 'success' : 'error'); 
            limpiarTablas();
            ObtenerVehiculosCompletados();
            ObtenerVehiculosEnProceso();
        })
        .catch();
    }
    else{
        showToast("Se ha cancelado el proceso","info");
    }
}

//Obtiene los vehiculos que ya estan completados
document.addEventListener("DOMContentLoaded",()=>{
    ObtenerVehiculosCompletados();
})

function ObtenerVehiculosCompletados(){ 
    fetch(`../Php/Mecanica/HistorialVehiculosReparados.php`)
    .then(response=>response.json())
    .then(Datos=>{
        Datos.forEach(datos=>{
            document.getElementById("Tabla-Historial-Reparaciones-body").innerHTML += `<tr>     <td>  ${datos.IdVehiculoReparacion} </td>  <td> ${datos.Marca} | ${datos.Modelo} </td>  <td>${datos.NombreCompleto} </td> <td>${datos.FechaEntrada}</td> <td>${datos.ProblemaReportado}</td></tr>`
        })
    })
    .catch(ex=>{console.log(ex);});
}
function LimpiarFormulario(){
    //Limpiar los campos del formulario

    SelectMarca.selectedIndex = 0;
    selectModelo.selectedIndex = 0;
   bloquearSelects();   
    document.getElementById("Cliente").selectedIndex = 0;
    document.getElementById("Fecha-Entrada").value = "";
    document.getElementById("Fecha-Salida").value = "";
    document.getElementById("Problema").value = "";
    document.getElementById("Diagnostico-Mecanico").value = "";
}

function bloquearSelects(){
    selectModelo.style.backgroundColor = "lightgray";
    SelectMarca.style.backgroundColor = "lightgray";
    selectModelo.disabled = true;
    SelectMarca.disabled = true;
}

function cancelarFormulario(){
    showToast("Formulario limpiado.","success");
    LimpiarFormulario();
}

function limpiarTablas(){
    document.getElementById("Tabla-Historial-Reparaciones-body").innerHTML = "";
    document.getElementById("Tabla-Vehiculos-Reparaciones-body").innerHTML = "";
}