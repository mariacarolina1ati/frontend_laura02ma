import express from "express"
import cors from "cors"
import mysql from "mysql2"

const app = express()
const port = 3333

app.use(cors())
app.use(express.json())

app.get("/", (request, response) => {

    const selectCommand = "SELECT nome, email FROM laurarufo_02ma"

    database.query(selectCommand, (error, users) => {
        if (error) {
            console.log(error)
            return
        } 

        response.json(users)
    })
})

app.post("/login", (request, response) => {
    const {email, senha} = request.body.user

    const selectCommand = "SELECT * FROM laurarufo_02ma WHERE email = ?"
    database.query(selectCommand, [email], (error, user) =>{
        if (error) {
            console.log(error)
            return
        }

        if (user.length === 0 || user[0].senha !== senha) {
            response.json({message: "Usuário ou senha incorretos"})
            return
        }

        response.json({id: user[0].id, nome: user[0].nome})
    })
})

app.post("/cadastrar", (request, response) => {
    const {nome, email, senha, confirmarSenha} = request.body.user
    const insertCommand = `
        INSERT INTO laurarufo_02ma(nome, email, senha, confirmarSenha)
        VALUES (?, ?, ?, ?)
    `

    const selectCommand = "SELECT * FROM laurarufo_02ma WHERE email = ?"

    database.query(selectCommand, [email], (error, results) => {
        if (error) {
            console.log(error);
            return response.status(500).json({ message: "Erro no servidor." });
        }
    
    if (results.length > 0){
            return response.json({ message: "Email já cadastrado!" });
        }

    database.query(insertCommand, [nome, email, senha, confirmarSenha], (error) => {
        if (error) {
            console.log(error)
            return
        }


        response.status(201).json({message: "Usuário cadastrado com sucesso!"})

    })
    })
})

app.listen(port, () => {
    console.log(`servidor rodando na porta ${port}!`)
})

const database = mysql.createPool({
    host: "benserverplex.ddns.net",
    user: "alunos",
    password: "senhaAlunos",
    database: "web_02ma",
    connectionLimit: 10
})