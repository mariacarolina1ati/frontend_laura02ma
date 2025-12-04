function init(){
    const login = document.querySelector("#menu")

    const user = JSON.parse(sessionStorage.getItem("user"))

    if (user) {
        login.innerHTML += `
          <span class="close-btn" id="close-btn">×</span>
          <ul>
              <li><a class="bemvindo" href="">Bem-Vindo(a), ${user.nome.split(" ")[0]}</a></li>
              <li><a href="/paginainicial.html">Home</a></li>
              <li><a href="/conteudo/conteudo.html">Conteúdo</a></li>
              <li><a href="/fundo do mar/fundodomar.html">Fundo do mar</a></li>
              <li><a href="/recomendacoes/recomendações.html">Recomendações</a></li>
              <li><a href="/jogo/jogo.html">Jogo</a></li>
          </ul>
        `
        return
    }

    login.innerHTML += `
        <span class="close-btn" id="close-btn">×</span>
        <ul>
            <li><a href="/index.html">Login</a></li>
            <li><a href="/paginainicial.html">Home</a></li>
            <li><a href="/conteudo/conteudo.html">Conteúdo</a></li>
            <li><a href="/fundo do mar/fundodomar.html">Fundo do mar</a></li>
            <li><a href="/recomendacoes/recomendações.html">Recomendações</a></li>
            <li><a href="/jogo/jogo.html">Jogo</a></li>
        </ul>
    `
}

init()

const hamburguer = document.getElementById('hamburguer');
const menu = document.getElementById('menu');
const closeBtn = document.getElementById('close-btn');

hamburguer.addEventListener('click', () => {
  menu.classList.add('active');  
  hamburguer.style.color = '#137299'
});

closeBtn.addEventListener('click', () => {
  menu.classList.remove('active');
  hamburguer.style.color = '#fff'
});

hamburguer.addEventListener('click', () => {  
  hamburguer.display = "none";   // Esconde o hamburguer
});

