// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// VARIABLES
let amigos = [];
let nombre = document.getElementById("amigo");
let listaDeAmigos = document.getElementById("listaAmigos");
let resultado = document.getElementById("resultado");


// FUNCIONES
function agregarAmigos(){
    let amigo = nombre.value.trim();
    if(amigo == ""){
        alert("Ingresa un nombre válido");
    } else{
        amigos.push(amigo);
        nombre.value = "";
        muestraAmigos();
    }
}


function muestraAmigos(){
    listaDeAmigos.innerHTML = "";
    amigos.forEach(amigo => {
        let lista = document.createElement("li");
        lista.innerHTML = amigo;
        listaDeAmigos.appendChild(lista);
    })
}


function sortearAmigos(){
    if(amigos.length === 0){
        alert("No tienes amigos por sortear");
        return;
    }else{
        let amigoAleatorio = Math.floor(Math.random() * amigos.length);
        let nombreAmigo = amigos[amigoAleatorio];
        resultado.innerHTML = "Tu amigo secreto es: " + nombreAmigo;
    }
}


function reiniciarListaDeAmigos(){
    nombre.value = "";
    amigos.length = 0;
    listaDeAmigos.innerHTML = "";
    resultado.innerHTML = ""
}



