

const button = document.querySelector("#button")

button.onclick = (event) => {
    event.preventDefault()
    signUp()
}

async function signUp() {
    
    const nome = document.querySelector("#nome").value
    const email = document.querySelector("#email").value
    const senha = document.querySelector("#senha").value
    const confirmarSenha = document.querySelector("#confirmarSenha").value

    if(nome === "" || email === "" || senha === "" || confirmarSenha === ""){
        alert("Preencha todos os campos!")
        return
    }

    if(senha !== confirmarSenha){
        alert("Senhas diferentes!")
        return
    }
    
    const user = {
        nome,
        email,
        senha
    }
    
    const response = await fetch("https://backend-laura02ma-84f1-qgw62sdvf-maria-carolinas-projects.vercel.app/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ user })
    }).then(response => response.json())

    const {message} = response

    alert(message)

    window.location.href = "../index.html"

}
