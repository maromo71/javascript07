const express = require('express');
const app = express();
const port = 3000;

// Middleware para o Express entender JSON no corpo das requisições.
// Deve ser declarado antes das rotas.
app.use(express.json());

// Nosso "banco de dados" em memória.
// Em uma aplicação real, isso seria um banco de dados como MongoDB ou PostgreSQL.
let tasks = [
    { id: 1, descricao: "Estudar Node.js", status: "pendente" },
    { id: 2, descricao: "Fazer o laboratório", status: "pendente" },
];
let proximoId = 3;

// --- ROTAS CRUD ---

// [R]EAD - Obter todas as tarefas
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// [R]EAD - Obter uma tarefa específica pelo ID
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) {
        return res.status(404).send('Tarefa não encontrada.');
    }
    res.json(task);
});

// [C]REATE - Adicionar uma nova tarefa
app.post('/tasks', (req, res) => {
    const novaTarefa = {
        id: proximoId++,
        descricao: req.body.descricao,
        status: req.body.status || "pendente"
    };
    tasks.push(novaTarefa);
    res.status(201).json(novaTarefa); // 201 = Created
});

// [U]PDATE - Atualizar uma tarefa existente
app.put('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (taskIndex === -1) {
        return res.status(404).send('Tarefa não encontrada.');
    }
    tasks[taskIndex].descricao = req.body.descricao || tasks[taskIndex].descricao;
    tasks[taskIndex].status = req.body.status || tasks[taskIndex].status;
    res.json(tasks[taskIndex]);
});

// [D]ELETE - Deletar uma tarefa
app.delete('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
    if (taskIndex === -1) {
        return res.status(404).send('Tarefa não encontrada.');
    }
    tasks.splice(taskIndex, 1);
    res.status(204).send(); // 204 = No Content
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`);
});