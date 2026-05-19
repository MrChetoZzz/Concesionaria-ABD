const LogInbtn = document.getElementById("LogInBtn");   

LogInbtn.addEventListener("click",()=>{
    iniciarSesion();
});

function iniciarSesion(){
    const Usuario = document.getElementById("username").value;
    const Contrasena = document.getElementById("password").value;

   let FormaSesion = new FormData();
   FormaSesion.append("Usuario", Usuario);
   FormaSesion.append("Contrasena", Contrasena);

    fetch("../Php/Sesion/IniciarSesion.php", {
        method: "POST",
        body: FormaSesion
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showToast(data.mensaje, "success");
            setTimeout(() => {
                window.location.href = "Inicio.php";
            }, 1500);
        } else {
            showToast("Error al iniciar sesión: " + data.mensaje, "error");
        }
    })
    .catch(error => {
        showToast("Error al iniciar sesión: " + error.mensaje, "error");
    });
}

async function CerrarSesion(){
    let Confirmacion = await customConfirm("¿Estás seguro de que deseas cerrar sesión?");

    if (Confirmacion) {
        window.location.href = '../Php/Sesion/CerrarSesion.php';
    }
}