// Jovelly Pino

console.log("Conectado");

function likes(elemento){
    let num_likes = parseInt(elemento.closest(".likes-contador").querySelector(".like").innerHTML);
    num_likes++;
    elemento.closest(".likes-contador").querySelector(".like").innerHTML = num_likes;
}