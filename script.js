

const button = document.querySelector("#button")

button.onclick = (event) => {
    event.preventDefault()
    signIn()
}

async function signIn() {
    const email = document.querySelector("#email").value
    const senha = document.querySelector("#senha").value

    if(email === "" || senha === ""){
        alert("Preencha todos os campos!")
        return
    }
    
    const user = {
        email,
        senha
    }
    
    const response = await fetch("https://backend-laura02ma-84f1-qgw62sdvf-maria-carolinas-projects.vercel.app/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ user })
    }).then(response => response.json())

    console.log(response)

    
    if(response.message) {
        alert(response.message)
        return
    }

    const {id, nome} = response

    sessionStorage.setItem("user", JSON.stringify({id, nome}))
    alert("Login realizado com sucesso!")
    window.location.href = "../paginainicial.html"
}
