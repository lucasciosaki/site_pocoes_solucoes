import express from "express";
import cors from "cors";
import sequelize from "./db_config.js";
import Potion from "./models/potion.model.js";
import potionRoutes from "./routes/potion.routes.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use("/api", potionRoutes);

const DEFAULT_POTIONS = [
  {
    nome: "Poção Blue Sky",
    descricao: "Essa poção provê um surto de inspiração por 24 horas. Foi utilizada por John Lennon quando escreveu Lucy in the Sky with Diamonds.",
    imagem: "/potion_blue_sky.png",
    preco: 300
  },
  {
    nome: "Poção do Perfume Misterioso",
    descricao: "Essa poção faz com que você fique cheirando lilás e groselha por 24 dias. Essência muito admirada pelos bruxos.",
    imagem: "/potion_perfume_misterioso.png",
    preco: 200
  },
  {
    nome: "Poção de Pinus",
    descricao: "Essa poção faz com que você fique 10 cm mais alto! Observação: efeitos colaterais desconhecidos.",
    imagem: "/potion_pinus.png",
    preco: 3000
  },
  {
    nome: "Poção da Beleza Eterna",
    descricao: "Veneno que mata rápido.",
    imagem: "/potion_beleza_eterna.png",
    preco: 100
  },
  {
    nome: "Poção do Arco-Íris",
    descricao: "Traz felicidade momentânea. Pode durar de 10 minutos a 2 dias.",
    imagem: "/potion_arco_iris.png",
    preco: 120
  },
  {
    nome: "Caldeirão das Verdades Secretas",
    descricao: "As pessoas lhe dirão apenas verdades por 1 hora. É necessário beber os 5L.",
    imagem: "/potion_caldeirao_verdades.png",
    preco: 150
  }
];

// Inicialização do Banco de Dados e Popular dados iniciais
async function initDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log("Banco de dados SQLite em memória sincronizado.");
    
    // Insere as poções padrão
    await Potion.bulkCreate(DEFAULT_POTIONS);
    console.log("Banco de dados inicializado com as poções padrão.");
  } catch (error) {
    console.error("Erro ao inicializar o banco de dados:", error);
  }
}

// Inicia o servidor
app.listen(PORT, async () => {
  await initDatabase();
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
