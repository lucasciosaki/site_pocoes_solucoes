import React, { useState } from 'react';

export function AdminView({ potions = [], onAddPotion, onDeletePotion }) {
  // Estados do formulário
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const [preco, setPreco] = useState('');

  // Estados de feedback e erros
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Validações básicas
    if (!nome.trim() || !descricao.trim() || !preco) {
      setErrorMsg('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    const priceNum = parseFloat(preco);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMsg('O preço deve ser um valor numérico positivo.');
      return;
    }

    // Criar objeto da poção
    const newPotion = {
      nome: nome.trim(),
      descricao: descricao.trim(),
      // Se não for digitado caminho da imagem, pode ficar vazio e usará o ícone SVG correspondente no frontend
      imagem: imagem.trim(), 
      preco: priceNum
    };

    // Callback para enviar ao componente pai
    onAddPotion(newPotion)
      .then(() => {
        setSuccessMsg('Poção cadastrada com sucesso nos arquivos da loja!');
        // Limpar formulário
        setNome('');
        setDescricao('');
        setImagem('');
        setPreco('');
      })
      .catch((err) => {
        setErrorMsg(err.message || 'Falha ao cadastrar poção no servidor.');
      });
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h2>Painel de Administração</h2>
        </header>

      {/* Estatísticas rápidas */}
      <section className="stats-cards">
        <div className="stat-card">
          <span className="stat-value">{potions.length}</span>
          <span className="stat-label">Poções Cadastradas</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">
            {potions.length > 0 
              ? Math.round(potions.reduce((acc, curr) => acc + curr.preco, 0) / potions.length) 
              : 0}
          </span>
          <span className="stat-label">Preço Médio (Moedas)</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">
            {potions.length > 0 ? Math.max(...potions.map(p => p.preco)) : 0}
          </span>
          <span className="stat-label">Poção Mais Valiosa</span>
        </div>
      </section>

      <div className="admin-grid">
        {/* Formulário de Cadastro */}
        <section className="admin-section form-section">
          <h3>➕ Cadastrar Nova Poção</h3>
          
          {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
          {successMsg && <div className="alert alert-success">{successMsg}</div>}

          <form onSubmit={handleSubmit} className="potion-form">
            <div className="form-group">
              <label htmlFor="nome">Nome da Poção *</label>
              <input
                type="text"
                id="nome"
                placeholder="Ex: Poção do Vôo Curto"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group flex-2">
                <label htmlFor="imagem">Caminho ou URL da Imagem (Opcional)</label>
                <input
                  type="text"
                  id="imagem"
                  placeholder="Ex: /images/pot.jpg ou deixe em branco"
                  value={imagem}
                  onChange={(e) => setImagem(e.target.value)}
                />
                 </div>

              <div className="form-group flex-1">
                <label htmlFor="preco">Preço *</label>
                <div className="input-with-prefix">
                  <span className="input-prefix">🪙</span>
                  <input
                    type="number"
                    id="preco"
                    placeholder="Ex: 150"
                    min="1"
                    step="any"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="descricao">Descrição dos Efeitos *</label>
              <textarea
                id="descricao"
                rows="4"
                placeholder="Descreva detalhadamente o que a poção faz, seus efeitos e advertências..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Preparar e Registrar Poção
            </button>
          </form>
        </section>

        {/* Tabela de Estoque */}
        <section className="admin-section list-section">
          <h3> Estoque Disponível ({potions.length})</h3>
          
          <div className="table-wrapper">
            {potions.length === 0 ? (
              <div className="empty-stock">
                <span className="empty-icon">🫙</span>
                <p>Nenhuma poção cadastrada no estoque atualmente.</p>
              </div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Visual</th>
                    <th>Nome / Efeitos</th>
                    <th>Preço</th>
                    <th style={{ textAlign: 'right' }}>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {potions.map((potion) => (
                    <tr key={potion.id}>
                      <td className="table-visual-cell">
                                        <img 
                          src={potion.imagem || '/potion_fallback.png'} 
                          alt={potion.nome} 
                          className="table-potion-img" 
                          onError={(e) => {
                            e.target.src = '/potion_fallback.png';
                          }} 
                        />
                      </td>
                      <td>
                        <div className="table-potion-name">{potion.nome}</div>
                        <div className="table-potion-desc">{potion.descricao}</div>
                      </td>
                      <td className="table-potion-price">
                        <span className="table-coin">🪙</span>
                        <span>{potion.preco}</span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            if (window.confirm(`Tem certeza de que deseja descartar e remover a "${potion.nome}" do estoque?`)) {
                              onDeletePotion(potion.id);
                            }
                          }}
                        >
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
