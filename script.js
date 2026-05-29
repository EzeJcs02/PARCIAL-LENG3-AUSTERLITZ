function registrar() {
    var n = validarNombre();
    var d = validarDNI();
    var f = validarFecha();
 
    if (n && d && f) {
        document.getElementById("mensajeExito").innerHTML = "¡Formulario enviado con éxito!";
    } else {
        document.getElementById("mensajeExito").innerHTML = "";
    }
}
 
function validarNombre() {
    var nombre = document.getElementById("nombre").value;
    var errorSpan = document.getElementById("errorNombre");
 
    if (nombre.trim().length < 3) {
        errorSpan.innerHTML = "El nombre debe tener al menos 3 caracteres.";
        return false;
    }
 
    var regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (regexSoloLetras.test(nombre) == false) {
        errorSpan.innerHTML = "El nombre solo debe contener letras, sin números ni caracteres especiales.";
        return false;
    }
 
    errorSpan.innerHTML = "";
    return true;
}
 
function validarDNI() {
    var dni = document.getElementById("dni").value.trim();
    var errorSpan = document.getElementById("errorDni");
 
    if (dni == "") {
        errorSpan.innerHTML = "El DNI es obligatorio.";
        return false;
    }
 
    if (isNaN(dni)) {
        errorSpan.innerHTML = "El DNI debe contener solo números.";
        return false;
    }
 
    if (dni.length !== 8) {
        errorSpan.innerHTML = "El DNI debe tener exactamente 8 dígitos.";
        return false;
    }
 
    errorSpan.innerHTML = "";
    return true;
}
 
function validarFecha() {
    var fechaStr = document.getElementById("fechaNacimiento").value;
    var errorSpan = document.getElementById("errorFecha");
 
    if (fechaStr == "") {
        errorSpan.innerHTML = "Debe ingresar su fecha de nacimiento.";
        return false;
    }
 
    var fechaNacimiento = new Date(fechaStr);
    var fechaActual = new Date();
 
    var edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
 
    if (edad < 18) {
        errorSpan.innerHTML = "Debe ser mayor de 18 años para inscribirse.";
        return false;
    }
 
    errorSpan.innerHTML = "";
    return true;
}
 
function hacerPreguntas() {
    var respuesta1 = prompt("¿Cuál es tu nacionalidad?");
    if (respuesta1 == null || respuesta1 == "") {
        respuesta1 = "No respondió";
    }
 
    var respuesta2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    if (respuesta2 == null || respuesta2 == "") {
        respuesta2 = "No respondió";
    }
 
    var respuesta3 = prompt("¿Por qué elegiste esta carrera?");
    if (respuesta3 == null || respuesta3 == "") {
        respuesta3 = "No respondió";
    }
 
    var caja = document.getElementById("contenedorPreguntas");
    caja.innerHTML = "<p><strong>Pregunta 1:</strong> " + respuesta1 + "</p>" +
                     "<p><strong>Pregunta 2:</strong> " + respuesta2 + "</p>" +
                     "<p><strong>Pregunta 3:</strong> " + respuesta3 + "</p>";
}
