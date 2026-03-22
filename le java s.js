document.getElementById("formContato").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    if(nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if(!email.includes("@")) {
        alert("Email inválido!");
        return;
    }

    document.getElementById("msg").innerText = "Mensagem enviada com sucesso!";
    
    // limpar campos
    document.getElementById("formContato").reset();
});