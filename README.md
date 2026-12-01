<div align="center">

# 🤠 Ranch 22 — Country Store

**E-commerce Full Stack de Moda Country, Botas, Vestuário e Acessórios**

[![Deploy on Vercel](https://img.shields.io/badge/Vercel-Online-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ranch22-loja.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Python](https://img.shields.io/badge/Python-3-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Flask](https://img.shields.io/badge/Flask-REST_API-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)

🔗 **Site em Produção:** [https://ranch22-loja.vercel.app](https://ranch22-loja.vercel.app)

</div>

---

## 📌 1. Ideia Geral do Projeto

A **Ranch 22 Country Store** é uma loja virtual completa voltada ao universo country e western, desenvolvida para unir a tradição do campo com a praticidade das compras online.

### Problema que resolve e principais funcionalidades
- **Catálogo dinâmico por departamentos:** organização clara entre **Masculino**, **Feminino** e **Acessórios**, além de filtros por tipo de peça (*Camisas, Botas, Calçados, Jaquetas, Calças, Chapéus, Acessórios e Outros*).
- **Seleção inteligente de tamanhos:** roupas exibem grade de tamanhos (`PP` a `XG` ou `34` a `52` para calças), enquanto botas e calçados exibem automaticamente a **numeração de calçado (`34` a `44`)**.
- **Autenticação e gerenciamento:** cadastro e login de usuários com senha protegida por hash **SHA-256**, sessão persistida no navegador e área administrativa para cadastrar, editar e excluir produtos.
- **Carrinho e finalização direta:** controle de quantidade, remoção de itens, frete grátis padronizado e envio do resumo do pedido diretamente para o **WhatsApp** da loja.

---

## 🛠️ 2. Tecnologias e Linguagens Utilizadas

| Camada | Tecnologias / Linguagens | Função no Sistema |
| :--- | :--- | :--- |
| **Front-end** | **JavaScript (ES6+)**, **React 19**, **Vite 8**, **React Router DOM 7**, **CSS3**, **React Icons** | Interface SPA responsiva, roteamento entre páginas, gerenciamento do carrinho (`Context API`) e consumo da API via `fetch`. |
| **Back-end** | **Python 3**, **Flask**, **Flask-CORS**, **Hashlib (SHA-256)** | API REST responsável pelas rotas de autenticação (`/api/login`, `/api/cadastro`) e CRUD do catálogo (`/api/produtos`). |
| **Banco de Dados** | **Arquivos TXT (`produtos.txt` e `usuarios.txt`)** estruturados em **JSON** | Persistência leve em texto puro (UTF-8), com leitura e gravação direta pelo back-end Flask. |
| **Deploy / Nuvem** | **Vercel** (`vercel.json` + Serverless Python) | Hospedagem do front-end estático (`frontEnd/dist`) e execução da API Flask em função serverless (`/api/index.py`). |

---

## 🎨 3. Paleta de Cores (Identidade Visual)

As cores definidas em [`frontEnd/src/index.css`](frontEnd/src/index.css) refletem couro, madeira, campo e detalhes dourados:

| Variável CSS | Cor | Código HEX | Uso Principal |
| :--- | :--- | :--- | :--- |
| `--marrom-escuro` | Marrom Café | `#1D0F08` | Cabeçalho fixo, rodapé, botões escuros e destaques |
| `--marrom` | Marrom Rústico | `#382014` | Textos secundários e títulos de seções |
| `--marrom-medio` | Marrom Médio | `#5A321B` | Links, subtítulos e selos |
| `--caramelo` | Caramelo | `#B8793E` | Acentos e hover de botões |
| `--dourado` | Dourado Western | `#D18A32` | Botões principais, estrelas e bordas ativas |
| `--bege` | Bege Areia | `#D8C3A5` | Bordas de cards, divisórias e fundos suaves |
| `--verde` | Verde Campo | `#9CB080` | Indicadores positivos e confirmações |
| `--branco` | Creme Claro | `#FCFAF6` | Fundo dos cards e superfícies |
| *(body)* | Pergaminho | `#FAF7F2` | Fundo geral das páginas |

---

## 🏗️ 4. Arquitetura do Sistema e Comunicação

```mermaid
flowchart LR
    U[Navegador / Usuário] -->|Interface SPA| R[React 19 + Vite]
    R -->|fetch /api/...| P{Ambiente}
    P -->|Local: Vite Proxy :5173 -> :5000| F[API REST Python / Flask]
    P -->|Produção: vercel.json -> /api/index.py| F
    F -->|Leitura e Escrita JSON| DB1[(produtos.txt)]
    F -->|Hash SHA-256 + JSON| DB2[(usuarios.txt)]
```

### Como o Front-end (Vite + React) conversa com o Back-end (Flask)
1. **Requisições HTTP via `fetch`:** o front-end nunca acessa os arquivos `.txt` diretamente. Toda comunicação passa por chamadas `fetch('/api/...')` (como `/api/produtos`, `/api/login` e `/api/cadastro`).
2. **Em desenvolvimento local:** o Vite sobe na porta `5173` e usa a configuração `server.proxy` em [`frontEnd/vite.config.js`](frontEnd/vite.config.js) para redirecionar automaticamente qualquer chamada `/api/*` para o servidor Flask em `http://localhost:5000`.
3. **Em produção na Vercel:** o arquivo [`vercel.json`](vercel.json) direciona todas as requisições `/api/(.*)` para [`api/index.py`](api/index.py) (que expõe o `app` do Flask), enquanto as demais rotas entregam o build compilado do React (`frontEnd/dist/index.html`).

### Como funciona a comunicação com o Banco de Dados em TXT
1. No arquivo [`app.py`](app.py), as funções `ler_arquivo_json(caminho)` e `salvar_arquivo_json(caminho, dados)` abrem `produtos.txt` e `usuarios.txt` com `encoding='utf-8'` e convertem os dados usando `json.load` e `json.dump`.
2. **Segurança das senhas:** antes de salvar um usuário em `usuarios.txt`, a função `hash_senha()` aplica `hashlib.sha256` sobre a senha, evitando armazenamento em texto puro.
3. **Adaptação para a Vercel:** como o sistema de arquivos da Vercel é somente leitura fora de `/tmp`, quando `VERCEL=1`, o `app.py` copia automaticamente `produtos.txt` e `usuarios.txt` do repositório para `/tmp/` na inicialização da função serverless, permitindo testar `POST`, `PUT`, `DELETE`, cadastro e login sem erro de permissão.

---

## ✅ 5. Atendimento aos Requisitos do Projeto Integrador (PDF)

| Requisito do PDF | Como foi implementado na Ranch 22 | Arquivo Principal |
| :--- | :--- | :--- |
| **Cadastro de usuários em TXT** | Formulário de cadastro envia `nome`, `email` e `senha` para `POST /api/cadastro`, salvando com hash SHA-256 em `usuarios.txt`. | [`Login.jsx`](frontEnd/src/pages/Login.jsx) / [`app.py`](app.py) |
| **Login com verificação no back-end** | `POST /api/login` compara o hash da senha enviada com `usuarios.txt` e retorna erro `401` quando inválido. | [`app.py`](app.py) |
| **Sessão e Logout** | Sessão salva em `localStorage` (`usuario_ranch22`) com evento global `ranch22-auth-changed` e botão **Sair da conta**. | [`Login.jsx`](frontEnd/src/pages/Login.jsx) |
| **Carrinho de compras** | Adiciona/remove itens, altera quantidades, preserva tamanho/numeração e calcula o total automaticamente. | [`CarrinhoContext.jsx`](frontEnd/src/context/CarrinhoContext.jsx) / [`Carrinho.jsx`](frontEnd/src/pages/Carrinho.jsx) |
| **Cadastro de produtos** | Painel administrativo para criar, editar e excluir produtos com upload de imagem, categorias e destaque. | [`CadastrarProduto.jsx`](frontEnd/src/pages/CadastrarProduto.jsx) |
| **Exibição dinâmica** | Páginas de início, departamentos, busca e detalhe carregam os 160 produtos dinamicamente via `GET /api/produtos`. | [`CatalogoDepartamento.jsx`](frontEnd/src/pages/CatalogoDepartamento.jsx) / [`DetalheProduto.jsx`](frontEnd/src/pages/DetalheProduto.jsx) |

---

## 📂 6. Organização das Pastas

```text
Projeto-integrador/
├── api/
│   └── index.py                  # Ponto de entrada Serverless do Flask na Vercel
├── app.py                        # API REST Flask, hash SHA-256 e leitura/escrita dos TXT
├── produtos.txt                  # Banco de dados TXT com 160 produtos (JSON)
├── usuarios.txt                  # Banco de dados TXT com contas de acesso (JSON)
├── requirements.txt              # Dependências Python para a Vercel (Flask, Flask-CORS)
├── vercel.json                   # Configuração de build e roteamento SPA + /api/*
├── backEnd/
│   ├── app.py                    # Atalho local para iniciar o servidor Flask
│   └── requirements.txt          # Dependências Python locais
└── frontEnd/
    ├── public/static/img/        # Imagens de vitrine dos produtos servidas em /static/img/...
    ├── src/
    │   ├── App.jsx               # Definição de todas as rotas do React Router
    │   ├── index.css             # Variáveis de cores, tipografia e estilos globais
    │   ├── components/           # MenuFixo, Nav, Carrossel, CardProduto, Footer
    │   ├── context/              # CarrinhoContext (estado global do carrinho)
    │   ├── data/                 # departamentos.js e produtos.js (categorias e tamanhos)
    │   ├── pages/                # Inicio, DetalheProduto, Login, Carrinho, CadastrarProduto, Sobre, Servicos, Contato, Trocas, Politica, etc.
    │   └── utils/                # Formatação de moeda BRL e geração de link WhatsApp
    ├── vite.config.js            # Configuração do Vite e proxy /api -> localhost:5000
    └── package.json              # Scripts e dependências do front-end
```

---

## 💻 7. Evidências do Desenvolvimento (Guia para os Slides)

Abaixo estão os principais trechos exigidos no roteiro de apresentação:

### A) Rotas do React ([`frontEnd/src/App.jsx`](frontEnd/src/App.jsx))
```jsx
<Routes>
  <Route path="/" element={<Inicio />} />
  <Route path="/produto/:id" element={<DetalheProduto />} />
  <Route path="/CARRINHO" element={<Carrinho />} />
  <Route path="/LOGIN" element={<Login />} />
  <Route path="/CADASTRO" element={<Login />} />
  <Route path="/cadastrar-produto" element={<CadastrarProduto />} />
  <Route path="/MASCULINO" element={<Masculino />} />
  <Route path="/FEMININO" element={<Feminino />} />
  <Route path="/acessorios" element={<Acessorios />} />
  <Route path="/SOBRE" element={<Sobre />} />
  <Route path="/SERVICOS" element={<Servicos />} />
  <Route path="/CONTATO" element={<Contato />} />
  <Route path="/TROCAS" element={<Trocas />} />
  <Route path="/POLITICA" element={<Politica />} />
</Routes>
```

### B) Comunicação Front-end ↔ Back-end com `fetch` ([`frontEnd/src/pages/Login.jsx`](frontEnd/src/pages/Login.jsx))
```javascript
const resposta = await fetch('/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: email.trim(), senha: senha.trim() })
})
const dados = await resposta.json()
```

### C) Rota de Login no Flask ([`app.py`](app.py))
```python
@app.route('/api/login', methods=['POST'])
def api_login():
    dados = request.get_json(silent=True) or {}
    email = str(dados.get('email', '')).strip().lower()
    senha = str(dados.get('senha', '')).strip()

    usuarios = ler_usuarios()
    hash_enviado = hash_senha(senha)

    for u in usuarios:
        if u.get('email', '').lower() == email and u.get('senha_hash') == hash_enviado:
            return jsonify({'sucesso': True, 'usuario': {'id': u['id'], 'nome': u['nome'], 'email': u['email'], 'tipo': u.get('tipo', 'cliente')}}), 200

    return jsonify({'erro': 'Usuário não existe.'}), 401
```

### D) Outra Rota do Flask — Listagem e Cadastro de Produtos ([`app.py`](app.py))
```python
@app.route('/api/produtos', methods=['GET'])
def api_produtos():
    produtos = ler_produtos()
    categoria = normalizar_categoria(request.args.get('categoria', ''))
    if categoria and categoria not in ['todos', 'todas']:
        produtos = [p for p in produtos if categoria in categorias_produto(p)]
    return jsonify(produtos), 200
```

---

## 🔌 8. Endpoints da API REST

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/status` | Retorna status da API e total de produtos e usuários |
| `GET` | `/api/produtos` | Lista produtos do `produtos.txt` (aceita `?categoria=` e `?q=`) |
| `POST` | `/api/produtos` | Cadastra novo produto no `produtos.txt` |
| `PUT` | `/api/produtos/<id>` | Atualiza um produto existente |
| `DELETE` | `/api/produtos/<id>` | Remove um produto do catálogo |
| `POST` | `/api/login` | Valida e-mail e senha (SHA-256) em `usuarios.txt` |
| `POST` | `/api/cadastro` | Cria nova conta de usuário em `usuarios.txt` |

---

## 🚀 9. Como Executar Localmente

### 1. Iniciar o Back-end (Flask)
```powershell
pip install -r requirements.txt
python app.py
```
API disponível em `http://localhost:5000`.

### 2. Iniciar o Front-end (React + Vite)
Em outro terminal:
```powershell
cd frontEnd
npm install
npm run dev
```
Aplicação disponível em `http://localhost:5173` (com proxy automático de `/api` para a porta `5000`).

---

## 👥 10. Equipe do Projeto

> *Preencha abaixo os nomes dos integrantes para a apresentação:*
- **Integrante 1:** *Antonio*
- **Integrante 2:** *Marcelo*
- **Integrante 3:** *Gabrielly*
- **Integrante 4:** *Victor*
- **Integrante 5:** *Julia*
