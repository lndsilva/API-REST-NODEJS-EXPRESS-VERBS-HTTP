const express = require('express')
const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Olá, Sistema de exemplo REST API')
})

app.get('/users', (req,res) => {
    const users = [
        {
            id: 1, name: 'Joaquina',
            id: 2, name: 'Mariana',
        }
    ]
    res.json(users)
})

app.post('/users', (req, res) => {
    const newUser = req.body
    console.log('Novo usuário criado', newUser)
    res.status(201).json({
        message: 'Usuário criado com sucesso', user: users
    })
})

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})