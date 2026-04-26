const email = "admin@exemplo.com";
const senha = "1234";

function verificarCredenciais() {

    const emailInformado = document.getElementById("email").value
    const senhaInformada = document.getElementById("senha").value 

    inf (emialInformado === email) { 
     alert("E-mail informado coorretamente!");
     if (senha informada === senha){
      alert ("Senha informada Corretamente!");
      window.location = "home.html";
     } else alert ("Senha informada incorretamente!");
     } else alert ("Senha informada incorretamente!"); 

}