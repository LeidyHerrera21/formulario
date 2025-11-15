document.getElementById("registroForm").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let dni = document.getElementById("dni").value.trim();
    let gmail = document.getElementById("gmail").value.trim();
    let celular = document.getElementById("celular").value.trim();
    let mensaje = document.getElementById("mensaje");

    // Validaciones
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    const dniReg = /^[0-9]{8}$/;
    const gmailReg = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const celularReg = /^[0-9]{9}$/;

    if (!soloLetras.test(nombre)) {
        mensaje.textContent = "Nombre inválido";
        mensaje.style.color = "yellow";
        return;
    }

    if (!soloLetras.test(apellido)) {
        mensaje.textContent = "Apellido inválido";
        mensaje.style.color = "yellow";
        return;
    }

    if (!dniReg.test(dni)) {
        mensaje.textContent = "El DNI debe tener 8 dígitos";
        mensaje.style.color = "yellow";
        return;
    }

    if (!gmailReg.test(gmail)) {
        mensaje.textContent = "Debe ingresar un correo @gmail.com";
        mensaje.style.color = "yellow";
        return;
    }

    if (!celularReg.test(celular)) {
        mensaje.textContent = "Celular inválido (9 dígitos)";
        mensaje.style.color = "yellow";
        return;
    }

    // Si todo está correcto
    mensaje.textContent = "Formulario enviado correctamente 🎉";
    mensaje.style.color = "lightgreen";

    // Puedes enviar o limpiar aquí si deseas
});
