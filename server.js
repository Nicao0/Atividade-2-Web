import express from 'express';
import cors from 'cors';
import { Sequelize, DataTypes } from 'sequelize';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Cria conexão com banco em memória [cite: 22, 23]
const sequelize = new Sequelize({
    dialect: "sqlite", // [cite: 24]
    storage: ":memory:", // [cite: 25]
    logging: false, // [cite: 26]
});

// Definição do Modelo 
const Pocao = sequelize.define('Pocao', {
    nome: { type: DataTypes.STRING, allowNull: false },
    descricao: { type: DataTypes.TEXT, allowNull: false },
    imagem: { type: DataTypes.STRING, allowNull: false }, // Salvando apenas a URL [cite: 8]
    preco: { type: DataTypes.INTEGER, allowNull: false }
});

// Sincroniza o banco e popula com dados iniciais
sequelize.sync({ force: true }).then(async () => {
    await Pocao.bulkCreate([
        {
            nome: "Poção Blue Sky",
            descricao: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
            imagem: "/pocaoazul.jpg",
            preco: 300
        },
        {
            nome: "Poção do Perfume Misterioso",
            descricao: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
            imagem: "/pocaoroxa.jpg",
            preco: 200
        }
    ]);
    console.log("Banco de dados sincronizado e populado.");
});

// Endpoints do Web Service 
app.get('/pocoes', async (req, res) => {
    const pocoes = await Pocao.findAll();
    res.json(pocoes);
});

app.post('/pocoes', async (req, res) => {
    const novaPocao = await Pocao.create(req.body);
    res.status(201).json(novaPocao);
});

app.delete('/pocoes/:id', async (req, res) => {
    await Pocao.destroy({ where: { id: req.params.id } });
    res.status(204).send();
});

// Armadilha para erros no servidor
const PORTA = 3001;
const server = app.listen(PORTA, () => {
    console.log(`Servidor rodando e PRESO na porta ${PORTA}.`);
    console.log(`Se o terminal fechar sozinho agora, temos um problema sério!`);
});

// Captura erros específicos do Express (ex: porta ocupada)
server.on('error', (err) => {
    console.error('Erro no Express:', err);
});

// Captura qualquer outro erro silencioso do Node
process.on('uncaughtException', (err) => {
    console.error('Erro fatal não tratado:', err);
});