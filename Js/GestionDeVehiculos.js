document.addEventListener("DOMContentLoaded",MarcaSelect);

//Agregarle marcas a los select marca 
function MarcaSelect(){
    let Selects = document.querySelectorAll(".Marca");
    const Marcas = ["Toyota","Ford","Nissan","Dodge","Honda"];

    //Iteracion de todos los selects para agregarle las marcas
    Selects.forEach(select => {
        for(let x = 0; x<Marcas.length;x++){
            let Opcion = document.createElement("option");
            Opcion.value = Marcas[x];
            Opcion.textContent = Marcas[x];
            select.appendChild(Opcion);
        }
    });
}

//Agregarle años al select año 
function AñoSelect(){
    let SelectAño = document.querySelectorAll(".Año");
    let año = new Date().getFullYear();

    //Iteracion de todos los selects para agregar las fechas o años
    SelectAño.forEach(Select =>{
        for(let x = año; x>1999;x--){
            let Opcion = document.createElement("option");
            Opcion.value = x;
            Opcion.textContent = x;
            Select.appendChild(Opcion);
        }
    });
}
//Evento DOMContentLoaded para cargar los modelos de la marca seleccionada al cargar la pagina
document.addEventListener("DOMContentLoaded", ()=>{
    let marca = document.getElementById("MarcaBV").value;
    let modelosSelect = document.getElementById("ModeloBV");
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
document.getElementById("MarcaBV").addEventListener("change", ()=>{
    let marca = document.getElementById("MarcaBV").value;
    let modelosSelect = document.getElementById("ModeloBV");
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



//Busqueda de vehiculos con fetch api
async function  BuscarVehiculo(){
    try{

    
    //Creacion de un objeto vehiculo para guardar sus datos en atributos
    const Vehiculo ={
        Marca: document.getElementById("MarcaBV").value,
        Modelo: document.getElementById("ModeloBV").value,
        Año: document.getElementById("AñoBV").value
    }
    //los datos los mandamos a parametrosURL
    const parametros = new URLSearchParams(Vehiculo);

    //le damos al fetch api la url del servidor donde nos dara los datos que pidamos 
    const response = await fetch(`../Php/GestionDeVehiculos/BuscarVehiculo.php?${parametros}`);
    //Convertimos los datos a json
    const Datos = await response.json();
    const tabla = document.getElementById("Tabla-Resultados");
    tabla.innerHTML = "";

    //Validamos que no este vacio el json
    if(Datos.length === 0){
        tabla.innerHTML = "<tr> <td>No se encontraron resultados</td>   </tr>"
    }else{
        tabla.innerHTML = "<tr>     <th>Marca</th> <th>Modelo</th> <th>Año</th> <th>Precio</th> <th>Estado</th>   </tr>";
        //Los datos obtenidos se pasan por un loop donde se van imprimiendo cada uno
        Datos.forEach(Dato=>{

            tabla.innerHTML+= `<tr> <td>${Dato.Marca}</td>  <td>${Dato.Modelo}</td> <td>${Dato.Año}</td>    <td>${formatCurrency(parseInt(Dato.Precio))}</td> <td>${(Dato.Estado) ? "Nuevo" : "Usado"}</td></tr>`;
        });
    }
    }
    catch(ex){
        console.error("Error:", error);
    }
}

//Agregar un vehiculo con fetch api
function AgregarVehiculo(){

    const validacionModelo = /^[a-zA-Z0-9\s]+$/;
    const validacionPrecio = /^[0-9]+$/;

    let FormaVehiculo = new FormData();

    //Validacion de imagenes, modelo, precio ya que son opciones de escritura y adjuncion del usuario
    if(document.getElementById("ImagenANV").files.length === 0){
        showToast("No se ha seleccionado ninguna imagen","error");
        return;
    }
    if(!validacionModelo.test(document.getElementById('ModeloANV').value)){
        showToast("Modelo no valido","error");
        return;
    }
    if(!validacionPrecio.test(document.getElementById("PrecioANV").value)){
        showToast("Precio no valido","error");
        return;
    }


    //Agregamos los datos puestos que agrego el usuario a la forma de datos
    FormaVehiculo.append("Marca", document.getElementById('MarcaANV').value);
    FormaVehiculo.append("Modelo", document.getElementById('ModeloANV').value);
    FormaVehiculo.append("Año", document.getElementById("AñoANV").value);
    FormaVehiculo.append("Precio", document.getElementById("PrecioANV").value);
    FormaVehiculo.append("Estado", (document.getElementById("EstadoANV").value == "Nuevo") ? 1 : 0);
    FormaVehiculo.append("ImagenSeleccionada", document.getElementById("ImagenANV").files[0]);

    //le damos una url al fetch con post para mandar datos
    fetch(`../Php/GestionDeVehiculos/AgregarVehiculo.php`,{

        method:'POST',
        body: FormaVehiculo
    })
    .then(response=>response.json())
    .then( dato=>{
        LimpiarFormularioAgregarAuto();
        showToast(`${dato.mensaje || dato.error}`, (dato.mensaje) ? "success" : "error");
    }).catch((ex)=>{console.log(ex)});
}


//previsualiza la imagen del vehiculo a agregar
function PrevisualizarImagen(){
    const ImagenSeleccionada = document.getElementById("ImagenANV");
    const PrevistaImagen = document.getElementById("PrevistaImagenANV");

    //Si no se agrega una imagen dara error
    if(ImagenSeleccionada.files.length === 0){
        PrevistaImagen.src = "#";
        showToast("No se ha seleccionado ninguna imagen","info");
        return;
    }
    const archivo = ImagenSeleccionada.files[0];
    const lector = new FileReader();

    //funcion flecha cuando llega al await el resultado de la imagen que le dimos, su ubicacion la visualizaremos en un img
    lector.onload = function(e){
        PrevistaImagen.src = e.target.result;
    }
    //mandamos el archivo
    lector.readAsDataURL(archivo);
}

//Evento cancelar si se cancela imagen 
document.getElementById("ImagenANV").addEventListener("cancel",()=>{
    showToast("No se ha seleccionado ninguna imagen","info");
})

//Mostrar todos los vehiculos disponibles en la tabla
document.addEventListener("DOMContentLoaded",()=>{
    let Filtrado = document.getElementById("Filtrar").value;
    const tabla = document.getElementById("Tabla-Vehiculos-Disponibles-body");
        tabla.innerHTML = "";
     fetch(`../Php/GestionDeVehiculos/MostrarVehiculosDisponibles.php?Filtrado=${Filtrado}`)
    .then(response=>response.json())
    .then(Datos=>{

        if(Datos.length === 0){
            tabla.innerHTML += "<tr><td>No hay vehiculos disponibles</td></tr>";
            return;
        }

        

        Datos.forEach(Dato=>{
            tabla.innerHTML+= 
            `
            <tr>
            <td>${Dato.Marca}</td>
            <td>${Dato.Modelo}</td>
            <td>${Dato.Año}</td>
            <td>${formatCurrency(parseInt(Dato.Precio))}</td>
            <td>${(Dato.Estado) ? "Nuevo" : "Usado"}</td>
            </tr>
            `;
            
        });
        

    }).catch((ex)=>{console.log(ex)});
    
});

document.getElementById("Filtrar").addEventListener("change",()=>{
    FiltrarHistorialVehiculos();
});

//Funcion para filtrar el historial de vehiculos
function FiltrarHistorialVehiculos(){
    let Filtrado = document.getElementById("Filtrar").value;
    fetch(`../Php/GestionDeVehiculos/MostrarVehiculosDisponibles.php?Filtrado=${Filtrado}`)
    .then(response=>response.json())
    .then(Datos=>{
        let tabla = document.getElementById("Tabla-Vehiculos-Disponibles-body");
        tabla.innerHTML = "";
        Datos.forEach(Dato=>{
            tabla.innerHTML+= `<tr> <td>${Dato.Marca}</td>  <td>${Dato.Modelo}</td> <td>${Dato.Año}</td>    <td>${formatCurrency(parseInt(Dato.Precio))}</td> <td>${(Dato.Estado) ? "Nuevo" : "Usado"}</td></tr>`;

});
    }).catch((ex)=>{console.log(ex)});
}

function LimpiarFormularioAgregarAuto(){
    document.getElementById("Form-Agregar-Nuevo-Vehiculo").reset();
    document.getElementById("PrevistaImagenANV").src = "https://placehold.co/300x200/eee/ccc?text=Vista+Previa";
}


//Función auxiliar para dar formato de moneda.
function formatCurrency(amount) {
    return amount.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
}   


//Ejecuciones del evento
document.addEventListener("DOMContentLoaded",AñoSelect);
document.getElementById("ImagenANV").addEventListener("change",PrevisualizarImagen);
document.getElementById("return").addEventListener("click",()=>{ window.location.href = "../Paginas/Inicio.php"});

const modalOverlay = document.getElementById('Agregar-Nuevo-Vehiculo');
function AbrirModalAgregarVehiculo() {
    modalOverlay.classList.add('active','animate__fadeIn'); 
    document.body.classList.add('modal-open');
}

function closeAgregarNuevoVehiculoModal() {
    modalOverlay.classList.remove('active', 'animate__fadeIn');
    document.body.classList.remove('modal-open');
    document.getElementById('Form-Agregar-Nuevo-Vehiculo').reset();
}

