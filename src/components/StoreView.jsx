import React, { useState } from 'react';

export function StoreView({ potions = [], onBuyPotion }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');

  // Filtro de poções
  const filteredPotions = potions.filter(potion => {
    const term = searchTerm.toLowerCase();
    return (
      potion.nome?.toLowerCase().includes(term) ||
      potion.descricao?.toLowerCase().includes(term)
    );
  });

  // Ordenação das poções
  const sortedPotions = [...filteredPotions].sort((a, b) => {
    if (sortBy === 'name-asc') return a.nome.localeCompare(b.nome);
    if (sortBy === 'name-desc') return b.nome.localeCompare(a.nome);
    if (sortBy === 'price-asc') return a.preco - b.preco;
    if (sortBy === 'price-desc') return b.preco - a.preco;
    return 0;
  });

  return (
    <div className="store-container">
      {/* Hero */}
      <section className="shop-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="shop-tag">Desde 1867</span>
          <h2 className="shop-title">Poções & Soluções</h2>
          <p className="shop-subtitle">
            Localizada no <strong>Beco da Última Saída</strong>. 
            O mais completo empório de elixires, misturas alquímicas e remédios arcanos para bruxos e mortais.
          </p>  
        </div>
      </section>

     
      {/* Seção de Catálogo de Poções */}
      <section className="catalog-section" id="produtos">
        <div className="catalog-header">
          <h3 className="section-title">Nossas Poções</h3>
          <p className="catalog-intro">Explore a nossa seleção de poções atualmente estocadas e prontas para entrega.</p>
          
          {/* Controles de Busca e Filtro */}
          <div className="catalog-controls">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Buscar poção pelo nome ou ingrediente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button className="clear-search" onClick={() => setSearchTerm('')}>×</button>
              )}
            </div>

            <div className="filter-box">
              <label htmlFor="sort-select">Ordenar por:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name-asc">Nome (A - Z)</option>
                <option value="name-desc">Nome (Z - A)</option>
                <option value="price-asc">Preço (Menor primeiro)</option>
                <option value="price-desc">Preço (Maior primeiro)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Listagem dos Cards */}
        {sortedPotions.length === 0 ? (
          <div className="no-results">
            <span className="no-results-icon">🔮</span>
            <p>Nenhuma poção encontrada para os critérios de busca.</p>
            <button className="btn btn-secondary" onClick={() => setSearchTerm('')}>Ver Todas</button>
          </div>
        ) : (
          <div className="potions-grid">
            {sortedPotions.map((potion) => (
              <div className="potion-card" key={potion.id}>
                
                <div className="potion-card-visual">
                  <div className="glow-effect" style={{
                    backgroundColor: potion.nome.toLowerCase().includes('blue') ? 'rgba(58,134,255,0.15)' :
                                     potion.nome.toLowerCase().includes('perfume') ? 'rgba(255,0,127,0.15)' :
                                     potion.nome.toLowerCase().includes('pinus') ? 'rgba(56,176,0,0.15)' :
                                     potion.nome.toLowerCase().includes('beleza') ? 'rgba(131,56,236,0.15)' :
                                     potion.nome.toLowerCase().includes('arco') ? 'rgba(255,189,0,0.15)' :
                                     'rgba(212,175,55,0.15)'
                  }}></div>
                  <img 
                    src={potion.imagem || '/potion_fallback.png'} 
                    alt={potion.nome} 
                    className="potion-card-img" 
                    onError={(e) => {
                      e.target.src = '/potion_fallback.png';
                    }} 
                  />
                </div>

                <div className="potion-card-info">
                  <h4 className="potion-card-title">{potion.nome}</h4>
                  <p className="potion-card-desc">{potion.descricao}</p>
                  
                  <div className="potion-card-footer">
                    <div className="potion-price">
                      <span className="coin-icon">🪙</span>
                      <span className="price-value">{potion.preco}</span>
                      <span className="price-currency">moedas</span>
                    </div>
                    <button 
                      className="btn btn-buy" 
                      onClick={() => onBuyPotion(potion)}
                    >
                      Comprar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
