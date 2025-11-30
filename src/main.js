// Arquivo principal da aplicação (Vite). Este script constrói
// a interface dentro do elemento #app e adiciona os eventos necessários
// para analisar a lista de itens colada pelo usuário.

function createApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container">
      <h1>Cruzador de Dados</h1>
      <p>Cole a sua lista (um item por linha) e clique em "Analisar" para encontrar relações e itens únicos.</p>
      <label for="data_list">Lista de dados:</label>
      <textarea id="data_list" placeholder="Cole aqui uma lista de itens, um por linha..."></textarea>
      <button id="analyzeBtn">Analisar</button>
      <div id="results" class="hidden">
        <div class="section" id="related-section">
          <h2>Itens Relacionados</h2>
          <div id="related-container"></div>
        </div>
        <div class="section" id="unrelated-section">
          <h2>Itens Sem Relação</h2>
          <div id="unrelated-container"></div>
        </div>
        <a href="#" id="newAnalysis" class="button-link">Nova Análise</a>
      </div>
    </div>
  `;

  // Função para encontrar relações (itens duplicados)
  function findRelations(items) {
    const freq = {};
    items.forEach(item => {
      const trimmed = item.trim();
      if (trimmed) {
        freq[trimmed] = (freq[trimmed] || 0) + 1;
      }
    });
    const related = [];
    const unrelated = [];
    Object.keys(freq).forEach(key => {
      if (freq[key] > 1) {
        related.push({ name: key, count: freq[key] });
      } else {
        unrelated.push(key);
      }
    });
    return { related, unrelated };
  }

  // Definição de estilos via JavaScript (poderia ser um arquivo CSS separado)
  const style = document.createElement('style');
  style.textContent = `
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f9f9f9;
    }
    .container {
      max-width: 900px;
      margin: 40px auto;
      padding: 20px;
      background: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 {
      text-align: center;
      color: #333;
    }
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: bold;
    }
    textarea {
      width: 100%;
      height: 200px;
      padding: 10px;
      font-size: 16px;
      border: 1px solid #ccc;
      border-radius: 4px;
      resize: vertical;
    }
    button {
      display: block;
      width: 100%;
      padding: 12px;
      margin-top: 20px;
      font-size: 18px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    button:hover {
      background-color: #45a049;
    }
    .section {
      margin-top: 30px;
    }
    .card {
      display: flex;
      align-items: center;
      margin-bottom: 16px;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      background-color: #fafafa;
    }
    .icon {
      font-size: 32px;
      margin-right: 16px;
    }
    .label {
      font-weight: bold;
      margin-bottom: 4px;
      color: #222;
    }
    .items-list {
      margin-left: 16px;
      color: #555;
    }
    .hidden {
      display: none;
    }
    .button-link {
      display: inline-block;
      padding: 10px 20px;
      margin-top: 20px;
      background-color: #4CAF50;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }
    .button-link:hover {
      background-color: #45a049;
    }
  `;
  document.head.appendChild(style);

  // Adicionar listeners após o HTML ser injetado
  const analyzeBtn = document.getElementById('analyzeBtn');
  const newAnalysis = document.getElementById('newAnalysis');
  analyzeBtn.addEventListener('click', () => {
    const rawList = document.getElementById('data_list').value;
    const items = rawList.split('\n');
    const { related, unrelated } = findRelations(items);
    const relatedContainer = document.getElementById('related-container');
    const unrelatedContainer = document.getElementById('unrelated-container');
    relatedContainer.innerHTML = '';
    unrelatedContainer.innerHTML = '';
    if (related.length > 0) {
      related.forEach(group => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="icon">👥</div>
          <div>
            <div class="label">${group.name} (${group.count})</div>
            <div class="items-list">${Array(group.count).fill(group.name).join(', ')}</div>
          </div>
        `;
        relatedContainer.appendChild(card);
      });
    } else {
      relatedContainer.innerHTML = '<p>Nenhum item relacionado encontrado.</p>';
    }
    if (unrelated.length > 0) {
      unrelated.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="icon">🧍</div>
          <div>
            <div class="label">${item}</div>
            <div class="items-list">Este item não possui outras ocorrências.</div>
          </div>
        `;
        unrelatedContainer.appendChild(card);
      });
    } else {
      unrelatedContainer.innerHTML = '<p>Todos os itens têm pelo menos uma relação.</p>';
    }
    document.getElementById('results').classList.remove('hidden');
  });
  newAnalysis.addEventListener('click', (event) => {
    event.preventDefault();
    document.getElementById('data_list').value = '';
    document.getElementById('related-container').innerHTML = '';
    document.getElementById('unrelated-container').innerHTML = '';
    document.getElementById('results').classList.add('hidden');
  });
}

// Inicializar aplicação quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', createApp);
} else {
  createApp();
}