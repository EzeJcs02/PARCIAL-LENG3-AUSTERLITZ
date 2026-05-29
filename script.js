// variable global para el juego
var juegoElegido = "";
function seleccionarJuego(tarjeta, nombre) {
    // saco la clase seleccionado a todas primero
    var tarjetas = document.getElementsByClassName("tarjeta");
    
    for(var i=0; i<tarjetas.length; i++) {
        tarjetas[i].classList.remove("seleccionado");
    }
    
    // se la pongo a la que clickie
    tarjeta.classList.add("seleccionado");
    juegoElegido = nombre; // guardo el juego
    
    // borro el error por las dudas si antes salto
    document.getElementById("error-juego").innerHTML = "";
}
function validarNickname() {
    var nick = document.getElementById("nickname").value;
    var error = document.getElementById("error-nickname");
    var exp = /^[a-zA-Z0-9]+$/; // solo letras y num
    
    if(nick.length < 3) {
        error.innerHTML = "Minimo 3 caracteres";
        return false;
    }
    
    if(exp.test(nick) == false) {
        error.innerHTML = "No se permiten espacios ni simbolos";
        return false;
    }
    
    error.innerHTML = "";
    return true;
}
function validarEdad() {
    var edad = document.getElementById("edad").value;
    var error = document.getElementById("error-edad");
    
    if(edad == "" || isNaN(edad)) {
        error.innerHTML = "Pone un numero";
        return false;
    }
    
    var num = parseInt(edad);
    if(num <= 16) {
        error.innerHTML = "Tenes que ser mayor de 16";
        return false;
    }
    
    error.innerHTML = "";
    return true;
}
function validarCodigo() {
    var cod = document.getElementById("codigo").value;
    var error = document.getElementById("error-codigo");
    
    if(cod == "" || isNaN(cod)) {
        error.innerHTML = "El codigo va en numeros";
        return false;
    }
    
    if(cod.length != 4) {
        error.innerHTML = "Tienen que ser 4 digitos justo";
        return false;
    }
    
    error.innerHTML = "";
    return true;
}
function validarJuego() {
    var error = document.getElementById("error-juego");
    
    if(juegoElegido == "") {
        error.innerHTML = "Elegi un juego de la lista primero";
        return false;
    }
    
    error.innerHTML = "";
    return true;
}
function registrar() {
    var n = validarNickname();
    var e = validarEdad();
    var c = validarCodigo();
    var j = validarJuego();
    
    // si da todo ok oculto el form y muestro lo otro
    if(n && e && c && j) {
        document.getElementById("seccion-formulario").style.display = "none";
        document.getElementById("seccion-preparacion").style.display = "block";
    }
}
function hacerPreguntas() {
    var hs = prompt("¿Cuántas horas por semana dedicás a jugar?");
    if(hs == null || hs == "") {
        hs = "No respondió esta pregunta";
    }
    
    var mod = prompt("¿Preferís jugar solo o en equipo?");
    if(mod == null || mod == "") {
        mod = "No respondió esta pregunta";
    }
    
    var r = prompt("¿Qué rol ocupás en tu equipo? (Atacante, Defensa, etc)");
    if(r == null || r == "") {
        r = "No respondió esta pregunta";
    }
    
    var div = document.getElementById("respuestas-preparacion");
    
    // imprimo en el html
    div.innerHTML = 
        "<p>Horas jugadas: " + hs + "</p>" +
        "<p>Modalidad: " + mod + "</p>" +
        "<p>Rol: " + r + "</p>";
}