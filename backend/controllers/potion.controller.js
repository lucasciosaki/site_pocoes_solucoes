import Potion from "../models/potion.model.js";

export const getPotions = async (req, res) => {
  try {
    const potions = await Potion.findAll();
    res.json(potions);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar poções", error: error.message });
  }
};

export const createPotion = async (req, res) => {
  try {
    const { nome, descricao, imagem, preco } = req.body;
    
    if (!nome || !descricao || preco === undefined) {
      return res.status(400).json({ message: "Nome, descrição e preço são obrigatórios." });
    }

    const newPotion = await Potion.create({
      nome,
      descricao,
      imagem: imagem || null,
      preco: parseFloat(preco)
    });
    
    res.status(201).json(newPotion);
  } catch (error) {
    res.status(500).json({ message: "Erro ao cadastrar poção", error: error.message });
  }
};

export const deletePotion = async (req, res) => {
  try {
    const { id } = req.params;
    const potion = await Potion.findByPk(id);
    
    if (!potion) {
      return res.status(404).json({ message: "Poção não encontrada." });
    }

    await potion.destroy();
    res.status(200).json({ message: "Poção removida com sucesso." });
  } catch (error) {
    res.status(500).json({ message: "Erro ao remover poção", error: error.message });
  }
};
