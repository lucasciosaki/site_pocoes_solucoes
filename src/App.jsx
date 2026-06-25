import { useState, useEffect } from 'react';
import { StoreView } from './components/StoreView';
import { AdminView } from './components/AdminView';
import './App.css';

const API_BASE_URL = 'http://localhost:3001/api/potions';

function App() {
  const isAdmPage = window.location.pathname.includes('adm.html');
  const [potions, setPotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'info' });

  // Função para exibir alertas rápidos
  const showToast = (message, type = 'info') => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3500);
  };

  // Carregar poções da API
  const loadPotions = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      
      if (response.ok) {
        const data = await response.json();
        setPotions(data);
      } else {
        throw new Error('Falha ao obter resposta do servidor.');
      }
    } catch (error) {
      console.error(error);
      showToast('Erro ao carregar poções do servidor.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPotions();
  }, []);

  // Cadastrar poção 
  const handleAddPotion = async (newPotion) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPotion)
      });
      
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || 'Falha ao salvar no banco de dados.');
      }
      
      const savedPotion = await response.json();
      setPotions(prev => [...prev, savedPotion]);
      showToast(`"${newPotion.nome}" criada no servidor!`, 'success');
      return savedPotion;
    } catch (err) {
      showToast(err.message || 'Erro ao cadastrar no servidor.', 'danger');
      throw err;
    }
  };

  // Remover poção 
  const handleDeletePotion = async (id) => {
    const potionToDelete = potions.find(p => p.id === id);
    const potionName = potionToDelete ? potionToDelete.nome : 'Poção';

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setPotions(prev => prev.filter(p => p.id !== id));
        showToast(`"${potionName}" removida do servidor!`, 'success');
      } else {
        throw new Error('Erro ao deletar no servidor');
      }
    } catch (err) {
      showToast('Erro ao deletar no servidor.', 'danger');
    }
  };

  // Ação de Compra na Loja
  const handleBuyPotion = (potion) => {
    showToast(`🔮 Você colocou a "${potion.nome}" no seu caldeirão de compras!`, 'success');
  };

  return (
    <>
      
      {toast.visible && (
        <div className={`toast-notification toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      
      {/* Barra de Navegação */}
      <header className="main-navbar">
        <div className="navbar-logo">
          <span className="logo-sparkles">✨</span>
          <span className="logo-text">Poções & Soluções</span>
        </div>
        
        <nav className="navbar-tabs">
          {isAdmPage ? (
            <>
              <a href="./" className="nav-tab">
                🔮 Loja
              </a>
              <span className="nav-tab active">
                🛡️ Administração
              </span>
            </>
          ) : (
            <>
              <span className="nav-tab active">
                🔮 Loja
              </span>
              <a href="adm.html" className="nav-tab">
                🛡️ Administração
              </a>
            </>
          )}
        </nav>

      </header>

      {/* Área de Conteúdo */}
      <main className="main-content">
        {loading ? (
          <div className="loading-screen">
            <div className="spinner"></div>
            <p>Invocando catálogo de poções...</p>
          </div>
        ) : !isAdmPage ? (
          <StoreView potions={potions} onBuyPotion={handleBuyPotion} />
        ) : (
          <AdminView 
            potions={potions} 
            onAddPotion={handleAddPotion} 
            onDeletePotion={handleDeletePotion} 
          />
        )}
      </main>

      {/* Rodapé */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4> Endereço</h4>
            <p>Beco da Última Saída, nº 7 ¾</p>
            <p>Londres Arcana - Reino Unido</p>
          </div>
          <div className="footer-section">
            <h4> Contato e Suporte</h4>
            <p>Canal de Corujas: contato@potionsesolucoes.com</p>
            <p>Telefone: (11) 9999-2026</p>
          </div>
          <div className="footer-section">
            <h4> Horário de Funcionamento</h4>
            <p>Segunda a Sexta: 08:00 às 18:00</p>
            
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 1867-{new Date().getFullYear()} Poções e Soluções. Desenvolvido para Annabelle Merigold. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
