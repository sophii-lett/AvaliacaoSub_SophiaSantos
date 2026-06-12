function mostrarDadosForm(event){
    event.preventDefault();

    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("iEmail").value;
    let telefone = document.getElementById("iTelefone").value;
    let endereco = document.getElementById("iEndereco").value;
    let dataNascimento = document.getElementById("iDataN").value;
    let mensagem = document.getElementById("Mensagem").value;

    let motivo = document.getElementById("slMotivo");
    let motivoSelecionado = motivo.options[motivo.selectedIndex].text;

    
    let partes = dataNascimento.split("-");
    let data = new Date(partes[0], partes[1] - 1, partes[2]);
    let dataFormatada = data.toLocaleDateString("pt-BR");

  
    let resumo =
        "CONFIRMA OS DADOS?\n\n" +
        "Nome: " + nome + "\n" +
        "Email: " + email + "\n" +
        "Telefone: " + telefone + "\n" +
        "Endereço: " + endereco + "\n" +
        "Data de nascimento: " + dataFormatada + "\n" +
        "Motivo: " + motivoSelecionado + "\n" +
        "Mensagem: " + mensagem;

  
    let confirmar = confirm(resumo);

    if(!confirmar){
        console.log("Envio cancelado pelo usuário.");
        return;
    }

   
    console.log("DADOS ENVIADOS");
    console.log("Nome:", nome);
    console.log("Email:", email);
    console.log("Telefone:", telefone);
    console.log("Endereço:", endereco);
    console.log("Data:", dataFormatada);
    console.log("Motivo:", motivoSelecionado);
    console.log("Mensagem:", mensagem);

    
    let novaJanela = window.open("", "_blank", "width=400,height=400");

    novaJanela.document.write(`
        <h2>Dados enviados com sucesso!</h2>
        <pre>
Nome: ${nome}
Email: ${email}
Telefone: ${telefone}
Endereço: ${endereco}
Data de nascimento: ${dataFormatada}
Motivo: ${motivoSelecionado}
Mensagem: ${mensagem}
        </pre>
    `);

    
    document.getElementById("resposta").innerText =
        "Formulário enviado com sucesso!";
}