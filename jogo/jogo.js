const hamburguer = document.getElementById('hamburguer');
const menu = document.getElementById('menu');
const closeBtn = document.getElementById('close-btn');

hamburguer.addEventListener('click', () => {
  menu.classList.add('active');
  hamburguer.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  menu.classList.remove('active');
  hamburguer.classList.remove('active');
});

function acessoQuiz() {
  const user = JSON.parse(sessionStorage.getItem("user"))

  if (user) {
        return
    }

    alert("Primeiro faça o login!")
    window.location.href = "/index.html"

}

acessoQuiz()