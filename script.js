const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const servico = document.getElementById("servico").value;
    const cpf = document.getElementById("cpf").value.trim();
    const endereco = document.getElementById("endereco").value.trim();

    if (nome.length < 3) {
        alert("Digite um nome válido.");
        return;
    }

    if (!email.includes("@")) {
        alert("Digite um e-mail válido.");
        return;
    }

    if (servico === "") {
        alert("Selecione um serviço.");
        return;
    }

    if (cpf.length !== 14) {
        alert("Digite um CPF no formato 000.000.000-00.");
        return;
    }

    if (endereco.length < 5) {
        alert("Digite um endereço válido.");
        return;
    }

    alert(
        "Agendamento realizado com sucesso!\n\n" +
        "Cliente: " + nome + "\n" +
        "E-mail: " + email + "\n" +
        "Serviço: " + servico
    );

    formulario.reset();

});