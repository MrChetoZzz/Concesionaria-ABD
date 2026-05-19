
document.addEventListener('DOMContentLoaded', function() {
    // Obtener todos los enlaces y secciones
    const links = document.querySelectorAll('.aside-link');
    const sections = document.querySelectorAll('.container-tab'); 

    // Función principal para cambiar la sección visible
    function mostrarSeccion(targetId) {
        
        // Ocultar todas las secciones y desactivar todos los enlaces
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none'; 
        });

        links.forEach(link => {
            link.classList.remove('active');
        });

        // Mostrar la sección deseada y activarla
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block'; 
            targetSection.classList.add('active'); 
            targetSection.classList.add('animate__animated', 'animate__fadeInUp');
            targetSection.addEventListener('animationend', () => {
                targetSection.classList.remove('animate__fadeInUp');
            });
        }
    }
    
    
    // Asignar Event Listeners a los Enlaces
    links.forEach((link, index) => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
           
            const targetId = link.getAttribute('href').substring(1);
            
            mostrarSeccion(targetId);
            adjuntarForm(targetId);
            
            // Marcar el enlace como activo
            link.classList.add('active');
        });

        // Inicialización
        if (index === 0) {
            link.classList.add('active');
            
            const initialTargetId = link.getAttribute('href').substring(1);
            const initialSection = document.getElementById(initialTargetId);
            adjuntarForm(initialTargetId);
            if(initialSection) {
                initialSection.style.display = 'block';
                initialSection.classList.add('active');
            }
        }
    });
});


document.addEventListener('DOMContentLoaded', function() {
    cargarUsuarios();

});
document.getElementById('Filtrar').addEventListener('change', function() {
    cargarUsuarios();
});

const buscadorUsuarios = document.getElementById('buscador-usuarios');
buscadorUsuarios.addEventListener('input', function() {
    let filtro = buscadorUsuarios.value.toLowerCase();
    const filas = document.querySelectorAll('#tabla-usuarios-body tr');
    filas.forEach(fila => {
        const nombreUsuario = fila.cells[1].textContent.toLowerCase();
        if(nombreUsuario.includes(filtro)) {
            fila.style.display = '';
        } else {
            fila.style.display = 'none';
        }
    });
});
function cargarUsuarios() {
    let Filtrado = document.getElementById('Filtrar').value;
    const contenedorUsuarios = document.getElementById('tabla-usuarios-body');

    fetch(`../Php/Sesion/MostrarUsuarios.php?Filtrado=${Filtrado}`)
        .then(response => response.json())
        .then(data => {
            if(data.length === 0) {
                contenedorUsuarios.innerHTML = '<p>No se encontraron usuarios.</p>';
                return;
            }
            let tablaHTML = '';
            data.forEach(usuario => {
                tablaHTML += 
             `
             <tr>
             <td>${usuario.IdUsuario}</td>
             <td>${usuario.Usuario}</td>
             <td>${usuario.Rol}</td>
             <td class="tabla-acciones-container"> 
             <button class="table-action-btn btn-editar" onclick="abrirEditarUsuario(${usuario.IdUsuario})">Editar</button>
             <button class="delete-btn" onclick="eliminarUsuario(${usuario.IdUsuario})"><img src="../Imagenes/Iconos/delete_icon.svg"></button>
             </td>
             </tr>
             `;
            });
            contenedorUsuarios.innerHTML = tablaHTML;
        })
        .catch(error => {
            console.error('Error al cargar usuarios:', error);
            contenedorUsuarios.innerHTML = '<p>Error al cargar usuarios.</p>';
        });   
}
async function eliminarUsuario(idUsuario) {
    let confirmacion = await customConfirm('¿Está seguro de que desea eliminar este usuario?');
    if(confirmacion) {
        try {
            let formaFolio = new FormData();
            formaFolio.append('ID', idUsuario);
            let response = await fetch(`../Php/Sesion/EliminarUsuario.php`, {
                method: 'POST',
                body: formaFolio
            });
            let result = await response.json();
            if(response.ok) {
                showToast(result.mensaje, 'success');
                cargarUsuarios();
            } else {
                showToast(result.error || 'Error al eliminar usuario', 'error');
            }
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            showToast('Error al eliminar usuario', 'error');
        }
    }
}
let currentUser; 
async function abrirEditarUsuario(idUsuario) {
    currentUser = idUsuario;
    adaptarFormulario();
    try{
        const usuario = await obtenerDatos(idUsuario);
        if(usuario) {
            abrirModal();
            const formulario = document.getElementById('form-usuario');
            formulario['nuevo-usuario'].value = usuario.Usuario;
            switch(usuario.Rol) {
                case 'admin':
                    formulario['rol'].selectedIndex = 0;
                    break;
                case 'vendedor':
                    formulario['rol'].selectedIndex = 1;
                    break;
                case 'mecanico':
                    formulario['rol'].selectedIndex = 2;
                    break;
            }
        }
    }
    catch(error){
        showToast(error.message, 'error');
        readaptarFormulario();
    }   
}
function abrirAgregarUsuario(){
    readaptarFormulario();
    abrirModal();
}
async function obtenerDatos(idUsuario) {
    try {
        let formaFolio = new FormData();
        formaFolio.append('ID', idUsuario);
        let response = await fetch(`../Php/Sesion/ObtenerUsuario.php`, {
            method: 'POST',
            body: formaFolio
        });
        const result = await response.json();
        if(!response.ok) {
            throw new Error(result.error || result.mensaje || 'Error al obtener datos.');
        }    
        return result;
        
    } catch (error) {
        throw error;
    }
}
async function editarUsuario() {
    const idUsuario = currentUser;
    const formulario = document.getElementById('form-usuario');
    if(!formulario['nuevo-usuario'].value || !formulario['rol'].value) {
    showToast('Por favor, complete todos los campos.', 'info');
    return;
    }
    let confirmacion = await customConfirm('¿Está seguro de que desea guardar los cambios?');
    if(confirmacion) {
        
let formData = new FormData();
formData.append('ID', idUsuario);
formData.append('Usuario', formulario['nuevo-usuario'].value);
formData.append('Rol', formulario['rol'].value);
try {
    let response = await fetch('../Php/Sesion/EditarUsuario.php', {
        method: 'POST',
        body: formData
    });
    let result = await response.json();
    if(response.ok) {
        showToast(result.mensaje, 'success');
        cerrarModal();
        cargarUsuarios();
    }
        else {
        showToast(result.error || 'Error al editar usuario', 'error');
    }
} catch (error) {
    console.error('Error al editar usuario:', error);
    showToast('Error al editar usuario', 'error'   );
}}
}

async function agregarUsuario() {
    const formulario = document.getElementById('form-usuario');
    if(!formulario['nuevo-usuario'].value || !formulario['contrasena'].value || !formulario['rol'].value) {
    showToast('Por favor, complete todos los campos.', 'info');
    return;
    }

    let confirmacion = await customConfirm('¿Está seguro de que desea agregar este usuario?');
    if(confirmacion) {
        
let formData = new FormData();
formData.append('Usuario', formulario['nuevo-usuario'].value);
formData.append('Contraseña', formulario['contrasena'].value);
formData.append('Rol', formulario['rol'].value);


try {
    let response = await fetch('../Php/Sesion/AgregarUsuario.php', {
        method: 'POST',
        body: formData
    });
    let result = await response.json();
    if(response.ok) {
        showToast(result.mensaje, 'success');
        cerrarModal();
        cargarUsuarios();
    } else {
        showToast(result.error || 'Error al agregar usuario', 'error');
    }
} catch (error) {
    console.error('Error al agregar usuario:', error);
    showToast('Error al agregar usuario', 'error'   );
}}
}

let modalOverlay; 
function abrirModal() {
    modalOverlay.classList.add('active', 'animate__fadeIn');
    document.body.classList.add('modal-open');
}
function cerrarModal() {
    modalOverlay.classList.remove('active', 'animate__fadeIn');
    document.body.classList.remove('modal-open');
    document.getElementById('form-usuario').reset();
}

let modalOverlayAuxiliar; 
function abrirModalAuxiliar() {
    modalOverlayAuxiliar.classList.add('active', 'animate__fadeIn');
    document.body.classList.add('modal-open');
}
function cerrarModalAuxiliar() {
    modalOverlayAuxiliar.classList.remove('active', 'animate__fadeIn');
    document.body.classList.remove('modal-open');
    document.getElementById('form-usuario').reset();
}


function adjuntarForm(seccion){
const formContainer = document.getElementById('form-container');
formContainer.innerHTML = '';
    switch(seccion){
        case 'Contenedor-Usuarios':
            formContainer.innerHTML = 
            `
             <div class="card-section modal-overlay animate__animated" id="Agregar-Nuevo-Usuario">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h2 id="form-title">Agregar Nuevo Usuario</h2>
                            <button type="button" class="modal-close" onclick="cerrarModal()">&times;</button>
                        </div>
                        <form id="form-usuario" method="post" class="form-grid">
                            <div class="form-group">
                                <label for="nuevo-usuario">Nombre de Usuario:</label>
                                <input type="text" id="nuevo-usuario" name="nuevo-usuario" >
                            </div>
                            <div class="form-group" id="contrasena-group">
                                <label for="contrasena">Contraseña:</label>
                                <input type="password" id="contrasena" name="contrasena" >
                            </div>
                            <div class="form-group">
                                <label for="rol">Rol:</label>
                                <select id="rol" name="rol" >
                                    <option value="admin">Administrador</option>
                                    <option value="vendedor">Vendedor</option>
                                    <option value="mecanico">Mecánico</option>
                                </select>
                            </div>
                            
                            <div class="form-group form-group-full">
                                <input type="button" value="Guardar Cambios" class="btn btn-accent" onclick="editarUsuario()" style="display:none" id="btn-guardar-cambios">
                                <input type="button" value="Agregar Usuario" class="btn btn-accent" onclick="agregarUsuario()" id="confirm-add-btn">
                            </div>
                        </form>
                    </div>
                </div> 
            `;
            modalOverlay = document.getElementById('Agregar-Nuevo-Usuario');
            break;
            case 'Contenedor-Toyota':
            formContainer.innerHTML = '';
            break;
    }
}

function adaptarFormulario() {
    document.getElementById('form-title').textContent = 'Editar Usuario';
    document.getElementById('contrasena-group').style.display = 'none';
    document.getElementById('confirm-add-btn').style.display = 'none'; 
    document.getElementById('btn-guardar-cambios').style.display = 'block';    
    }

function readaptarFormulario() {
    document.getElementById('form-title').textContent = 'Agregar Nuevo Usuario';
    document.getElementById('contrasena-group').style.display = 'block';
    document.getElementById('confirm-add-btn').style.display = 'block'; 
    document.getElementById('btn-guardar-cambios').style.display = 'none';    
    }