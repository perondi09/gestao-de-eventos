import express from 'express';

const app = express();
app.use(express.json());

const eventos = [
    {
        id: 1,
        nome: 'Evento 1',
        data: '2023-06-01',
        local: 'Local 1',
        descricao: 'Descrição do Evento 1'
    },
    {
        id: 2,
        nome: 'Evento 2',
        data: '2023-07-15',
        local: 'Local 2',
        descricao: 'Descrição do Evento 2'
    },
];

const PORTA = 3000;

app.get("/", (req, res) => {
    res.status(200).send("home page");
});

app.get("/eventos", (req, res) => {
    res.status(200).json(eventos);
});

app.get("/eventos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const evento = eventos.find(evento => evento.id === id);
    res.status(200).json(evento);
});

app.post("/eventos", (req, res) => {
    eventos.push(req.body);
    res.status(201).send("Evento adicionado com sucesso");
});

app.put("/eventos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = eventos.findIndex(evento => evento.id === id);
    eventos[index].nome = req.body.nome;
    res.status(200).json(eventos[index]);
});

app.delete("/eventos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = eventos.findIndex(evento => evento.id === id);
    eventos.splice(index, 1);
    res.status(200).send("Evento deletado com sucesso");
});

export default app;