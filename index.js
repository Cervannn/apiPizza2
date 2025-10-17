import express, { request, response } from 'express'

const app = express();

const PORTA = 3333;

app.get('/', (request, response) => {
    response.json({ message: "Bem-Vindo á API da Pizzaria Senac!"})
})

app.use(express.json());

app.listen(PORTA, () => {
    console.log(`Servidor Rodando na porta ${PORTA}. Acesse http://localhost:${PORTA}`);
})

const listaDeClientes = [
    { id: 1, nome: 'João Silva', email: 'joao.silva@exemple.com'},
    { id: 2, nome: 'Maria Santos', email: 'maria.santos@exemple.com'},
    { id: 3, nome: 'Pedro Almeida', email: 'pedro.almeida@exemple.com'}
];

app.get('/clientes', (req, res) => {
    res.json(listaDeClientes);
});

app.get('/clientes/:id', (req, res) => {
    const idDoCliente = parseInt(req.params.id);

    const cliente = listaDeClientes.find(c => c.id === idDoCliente);

    if (cliente) {
        res.json(cliente);
    } else {

        res.status(404).json({ mensagem: 'Cliente não encontrado.'})
    }
});

app.post('/clientes', (req, res) => {
    const novoCliente = req.body;

    console.log('Recebemos um novo cliente:', novoCliente);

    res.json({ message: `Cliente ${novoCliente.nome} cadastrado com sucesso!`, data: novoCliente})
    
});