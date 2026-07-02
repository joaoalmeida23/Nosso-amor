// Respostas
const respostas = {};

// Validação da beleza
function validarBeleza() {

    const beleza = Number(document.getElementById("beleza").value);

    if (beleza < 999999999) {

        alert("❌ Valor incorreto!\n\nA beleza mínima permitida é 999999999 ❤️");

        document.getElementById("beleza").value = 999999999;
        document.getElementById("beleza").focus();

        return;
    }

    proximaTela(1);

}

// Próximas telas
function proximaTela(numeroAtual){

    document.getElementById("tela"+numeroAtual).classList.remove("ativa");

    document.getElementById("tela"+(numeroAtual+1)).classList.add("ativa");

}

// Botão WhatsApp
document.getElementById("btnWhatsapp").addEventListener("click", function(){

    respostas.nome = document.getElementById("nome").value;
    respostas.sobrenome = document.getElementById("sobrenome").value;
    respostas.idade = document.getElementById("idade").value;
    respostas.beleza = document.getElementById("beleza").value;

    respostas.nomeJoao = document.getElementById("nomeJoao").value;
    respostas.sobrenomeJoao = document.getElementById("sobrenomeJoao").value;
    respostas.idadeJoao = document.getElementById("idadeJoao").value;
    respostas.amor = document.getElementById("amor").value;

    respostas.amor1 = document.getElementById("amor1").value;
    respostas.amor2 = document.getElementById("amor2").value;
    respostas.amor3 = document.getElementById("amor3").value;

    respostas.pergunta1 = document.getElementById("pergunta1").value;
    respostas.pergunta2 = document.getElementById("pergunta2").value;

    respostas.mensagem = document.getElementById("mensagem").value;

    const texto = `❤️ Respostas da Esther ❤️

👩 Nome:
${respostas.nome} ${respostas.sobrenome}

🎂 Idade:
${respostas.idade}

😍 Nível de beleza:
${respostas.beleza}

❤️ Meu noivo:
${respostas.nomeJoao} ${respostas.sobrenomeJoao}

💘 Nível de amor:
${respostas.amor}

💕 Três coisas que amo no João:

1. ${respostas.amor1}

2. ${respostas.amor2}

3. ${respostas.amor3}

💖 O que mais mexe comigo:

${respostas.pergunta1}

🥰 Se estivéssemos juntos hoje:

${respostas.pergunta2}

💌 Minha mensagem:

${respostas.mensagem}

❤️`;

    // COLOQUE SEU NÚMERO AQUI
    const numero = "5511951228125";

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");

});