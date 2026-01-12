const numeroVirgula = document.getElementById("inp-number-valor");
const pessoas = document.getElementById("inp-number-people");
const gorgetaCustom = document.getElementById("inp-gorgeta");
const btnReset = document.getElementById("btn-reset");
const botoes = document.querySelectorAll(".btn-valor");
const texto = document.querySelector(".erro-text");
const textGorgeta = document.querySelector(".valor-gorgeta");
const txtContaTotal = document.querySelector(".valor-total");

const valorConta = [];
/* // Utilizando um Set para garantir valores únicos
const setValor = new Set(); */
const numPessoas = [];
const botaoValor = [];
const valorGorgetaCustom = [];

//Usando a tecla Enter
numeroVirgula.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        const numeroString = numeroVirgula.value;
        const numeroFloat = parseFloat(numeroString.replace(",", "."));
        if (numeroFloat > 0) {
            valorConta.push(numeroFloat);

            gorgetaCustom.focus();
        }
    }
})

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const classBtn = botao.classList;
        const valor = botao.value / 100;
        botaoValor.push(valor);

        if (valor === botaoValor[botaoValor.length - 1]) {
            console.log(botaoValor[botaoValor.length - 1]);
            classBtn.toggle("btn-ativo");
        }
        // Remover a classe btn-ativo de todos os outros botões
        botoes.forEach(outroBotao => {
            if (outroBotao !== botao) {
                outroBotao.classList.remove('btn-ativo');
                outroBotao.classList.remove('btn-inativo');
            }
        });
    });
});

//Usando a tecla Enter
gorgetaCustom.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        const gorgeta = gorgetaCustom.value / 100;
        valorGorgetaCustom.push(gorgeta);
        pessoas.focus()
    }
})

//Usando a tecla Enter
pessoas.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();



        if (pessoas.value <= 0) {
            texto.classList.add("erro-text-ativo");
            texto.classList.add("erro-text")
            pessoas.classList.toggle("erro-input");
        } else if (pessoas.value > 0) {
            texto.classList.remove("erro-text-ativo");
            texto.classList.add("erro-text")
            pessoas.style.border = "2px solid var(--light-grayish-cyan)";
            numPessoas.push(pessoas.value)

            const contaValor = valorConta[valorConta.length - 1];
            const btnValor = botaoValor[botaoValor.length - 1] || 0;
            const valorGorgetaCust = valorGorgetaCustom[valorGorgetaCustom.length - 1] || 0; // Valor padrão 0
            const numeroPessoas = numPessoas[numPessoas.length - 1];

            const gorgetaPorPessoa = (contaValor * (btnValor + valorGorgetaCust)) / numeroPessoas;
            console.log(`O valor da gorgeta por pessoa é de $${gorgetaPorPessoa.toFixed(2)}`)
            textGorgeta.textContent = `$${gorgetaPorPessoa.toFixed(2)}`;
            const valorPorPessoa = (contaValor + gorgetaPorPessoa) / numeroPessoas;
            console.log(`O valor da conta total por pessoa é de $${valorPorPessoa.toFixed(2)}`);
            txtContaTotal.textContent = `$${valorPorPessoa.toFixed(2)}`;
            btnReset.focus();
        }

        if (pessoas.value > 0 && valorConta.length > 0) {
            btnReset.classList.add("btn-reset-active");
            btnReset.classList.remove("btn-reset");
            console.log(btnReset.classList);
        }
    }
});

btnReset.addEventListener("click", () => {
    if (pessoas.value > 0 && valorConta.length > 0) {
        // Limpar arrays
        numPessoas.length = 0;
        botaoValor.length = 0;
        valorGorgetaCustom.length = 0;

        // Limpar inputs
        numeroVirgula.value = "";
        pessoas.value = "";
        gorgetaCustom.value = "";

        // Remover classes dos botões
        botoes.forEach(outroBotao => {
            outroBotao.classList.remove('btn-ativo');
            outroBotao.classList.remove('btn-inativo');
        });

        //Trocar as classes
        btnReset.classList.remove("btn-reset-active");
        btnReset.classList.add("btn-reset");

        //Limpar textos
        textGorgeta.textContent = `$0.00`;
        txtContaTotal.textContent = `$0.00`;

        //Limpar os evento de erro
        texto.classList.remove("erro-text-ativo");
        texto.classList.add("erro-text")
    };
});

//Usando o blur(Quando perde o foco)
numeroVirgula.addEventListener("blur", function () {

    const numeroString = numeroVirgula.value;
    const numeroFloat = parseFloat(numeroString.replace(",", "."));
    if (numeroFloat > 0) {
        valorConta.push(numeroFloat);

        gorgetaCustom.focus();
    }
})

//Usando o blur(Quando perde o foco)
gorgetaCustom.addEventListener("blur", function () {

        const gorgeta = gorgetaCustom.value / 100;
        valorGorgetaCustom.push(gorgeta);
        pessoas.focus()
    
})

//Usando o blur(Quando perde o foco)
pessoas.addEventListener("blur", function () {

    if (pessoas.value <= 0) {
        texto.classList.add("erro-text-ativo");
        texto.classList.add("erro-text")
        pessoas.classList.toggle("erro-input");
    } else if (pessoas.value > 0) {
        texto.classList.remove("erro-text-ativo");
        texto.classList.add("erro-text")
        pessoas.style.border = "2px solid var(--light-grayish-cyan)";
        numPessoas.push(pessoas.value)

        const contaValor = valorConta[valorConta.length - 1];
        const btnValor = botaoValor[botaoValor.length - 1] || 0;
        const valorGorgetaCust = valorGorgetaCustom[valorGorgetaCustom.length - 1] || 0; // Valor padrão 0
        const numeroPessoas = numPessoas[numPessoas.length - 1];

        const gorgetaPorPessoa = (contaValor * (btnValor + valorGorgetaCust)) / numeroPessoas;
        console.log(`O valor da gorgeta por pessoa é de $${gorgetaPorPessoa.toFixed(2)}`)
        textGorgeta.textContent = `$${gorgetaPorPessoa.toFixed(2)}`;
        const valorPorPessoa = (contaValor + gorgetaPorPessoa) / numeroPessoas;
        console.log(`O valor da conta total por pessoa é de $${valorPorPessoa.toFixed(2)}`);
        txtContaTotal.textContent = `$${valorPorPessoa.toFixed(2)}`;
        btnReset.focus();
    }

    if (pessoas.value > 0 && valorConta.length > 0) {
        btnReset.classList.add("btn-reset-active");
        btnReset.classList.remove("btn-reset");
        console.log(btnReset.classList);
    }
});