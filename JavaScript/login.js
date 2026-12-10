const formularioLogin = document.querySelector("#form-login");
const formularioCadastro = document.querySelector("#form-cadastro");
const linkLogin = document.querySelector("#mostrar-login");
const linkCadastro = document.querySelector("#mostrar-cadastro");
const mensagemLogin = document.querySelector("#mensagem-login");

linkCadastro.addEventListener("click", () =>{
    formularioLogin.classList.add("oculto");
    formularioCadastro.classList.remove("oculto")
});

linkLogin.addEventListener("click", () =>{
    formularioCadastro.classList.add("oculto");
    formularioLogin.classList.remove("oculto");
});

formularioCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeCadastro = document.querySelector("#nome-cadastro").value;
    const emailCadastro = document.querySelector("#email-cadastro").value;
    const senhaCadastro = document.querySelector("#senha-cadastro").value;
    const senhaConfirmada = document.querySelector("#senha-confirmada").value;

    if (nomeCadastro.trim() === ""){
        alert("Por Favor, Informe seu Nome!")
        return;
    }
    if (emailCadastro.trim() === ""){
        alert("Por Favor, Insira um Email!")
        return;
    }
    if (senhaCadastro.length < 6){
        alert("A senha precisa ter pelo menos 6 caracteres!");
        return;
    }
    if (senhaCadastro !== senhaConfirmada){
        alert("As senhas não coincidem")
        return;
    }

    const usuario = {
        nome: nomeCadastro,
        email: emailCadastro,
        senha: senhaCadastro
    };
    localStorage.setItem("usuario", JSON.stringify(usuario));
    alert("Cadastro realizado com sucesso!");

    formularioCadastro.classList.add("oculto")
    formularioLogin.classList.remove("oculto")
    formularioCadastro.reset();
});

formularioLogin.addEventListener("submit", (event) =>{
    event.preventDefault();

    const emailLogin = document.querySelector("#email-login").value;
    const senhaLogin = document.querySelector("#senha-login").value;

    const usuarioSalvo = localStorage.getItem("usuario");
    if (usuarioSalvo === null){
        alert("Nenhum usuário cadastrado.")
        return;
    }
    const usuario = JSON.parse(usuarioSalvo);


    if (emailLogin !== usuario.email){
        alert("Email incorreto.");
        return;
    }
    if (senhaLogin !== usuario.senha){
        alert("Senha incorreta.");
        return;
    }

    mensagemLogin.textContent = `Bem-vindo(a), ${usuario.nome}!`;
    mensagemLogin.classList.remove("oculto");

    localStorage.setItem("usuarioLogado", JSON.stringify({
    nome: usuario.nome,
    email: usuario.email
}));

    setTimeout(() => {window.location.href = "index.html";}, 1500);
});
