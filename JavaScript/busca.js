// Faz a barra de pesquisa funcionar nas páginas que NÃO são a home:
// ao apertar Enter, vai para a home já com o termo pesquisado.
const campoBuscaGeral = document.querySelector(".busca");
const estaNaHome = document.querySelector(".vitrine") !== null;

if (campoBuscaGeral && !estaNaHome) {
    campoBuscaGeral.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            const termo = campoBuscaGeral.value.trim();
            window.location.href = "index.html?busca=" + encodeURIComponent(termo);
        }
    });
}