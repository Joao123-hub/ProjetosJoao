// ===================================================
// SCRIPT DA LOJA OFICIAL PALMEIRAS
// Lógica de cadastro baseada no modelo visto em aula
// ===================================================

// pega o formulario de cadastro (so existe na pagina cadastro.html)
var formCadastro = document.getElementById("formCadastro");

// so executa esse bloco se a pagina tiver o formulario de cadastro
if (formCadastro) {

    formCadastro.addEventListener("submit", function (evento) {

        // impede o formulario de recarregar a pagina
        evento.preventDefault();

        // pegando os valores digitados pelo usuario
        var nome = document.getElementById("nome").value;
        var email = document.getElementById("email").value;
        var senha = document.getElementById("senha").value;
        var confirmaSenha = document.getElementById("confirmaSenha").value;
        var idade = document.getElementById("idade").value;

        var formularioValido = true;

  
        document.getElementById("erroNome").textContent = "";
        document.getElementById("erroEmail").textContent = "";
        document.getElementById("erroSenha").textContent = "";
        document.getElementById("erroConfirmaSenha").textContent = "";
        document.getElementById("erroIdade").textContent = "";

    
        if (nome.trim() === "" || nome.trim().length < 3) {
            document.getElementById("erroNome").textContent = "Digite um nome com pelo menos 3 letras.";
            formularioValido = false;
        }


        var arrobaPosicao = email.indexOf("@");
        var pontoPosicao = email.lastIndexOf(".");

        if (email.trim() === "" || arrobaPosicao < 1 || pontoPosicao < arrobaPosicao) {
            document.getElementById("erroEmail").textContent = "Digite um e-mail válido.";
            formularioValido = false;
        }

        if (senha.length < 6) {
            document.getElementById("erroSenha").textContent = "A senha precisa ter no mínimo 6 caracteres.";
            formularioValido = false;
        }

        
        if (confirmaSenha !== senha) {
            document.getElementById("erroConfirmaSenha").textContent = "As senhas não são iguais.";
            formularioValido = false;
        }

        if (idade === "" || idade < 13) {
            document.getElementById("erroIdade").textContent = "Você precisa ter pelo menos 13 anos para se cadastrar.";
            formularioValido = false;
        }

       
        if (formularioValido === true) {

            
            var mensagemSucesso = document.getElementById("mensagemSucesso");
            mensagemSucesso.style.display = "block";

           
            console.log("Usuario cadastrado:");
            console.log("Nome: " + nome);
            console.log("Email: " + email);
            console.log("Idade: " + idade);

            r
            formCadastro.reset();

        } else {
       
            document.getElementById("mensagemSucesso").style.display = "none";
        }

    });

}


// ===================================================
// LOGICA DO FORMULARIO DE CONTATO (pagina contato.html)
// ===================================================

var formContato = document.getElementById("formContato");

if (formContato) {

    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault();

        var nomeContato = document.getElementById("nomeContato").value;

        // validacao simples so pra nao enviar formulario vazio
        if (nomeContato.trim() === "") {
            alert("Por favor, preencha seu nome antes de enviar.");
            return;
        }

        alert("Mensagem enviada! Em breve entraremos em contato, " + nomeContato + ".");
        formContato.reset();
    });

}
