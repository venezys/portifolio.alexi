// validação simples do formulário

document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("formContato");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let nome = document.getElementById("nome").value;
let email = document.getElementById("email").value;
let mensagem = document.getElementById("mensagem").value;

if(nome === "" || email === "" || mensagem === ""){

alert("Por favor, preencha todos os campos.");
return;

}

let emailValido = /\S+@\S+\.\S+/;

if(!emailValido.test(email)){

alert("Digite um email válido.");
return;

}

alert("Mensagem enviada com sucesso!");

form.reset();

});

}

});