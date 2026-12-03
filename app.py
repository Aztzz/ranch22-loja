import os
import json
import hashlib
import unicodedata
import urllib.error
import urllib.request
import time
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

# Caminhos principais do projeto
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIST = os.path.join(BASE_DIR, 'frontEnd', 'dist')
PRODUTOS_IMG_DIR = os.path.join(BASE_DIR, 'frontEnd', 'public', 'static', 'img', 'produtos')

app = Flask(
    __name__,
    static_folder=FRONTEND_DIST if os.path.isdir(FRONTEND_DIST) else None,
    static_url_path=''
)

app.secret_key = 'ranch22_chave_secreta_projeto_integrador_country'
CORS(app, resources={r"/api/*": {"origins": "*"}})

# O catálogo continua em produtos.txt localmente e no Blob privado em produção.
SEED_PRODUTOS = os.path.join(BASE_DIR, 'produtos.txt')
SEED_USUARIOS = os.path.join(BASE_DIR, 'usuarios.txt')
VERCEL_RUNTIME = os.environ.get('VERCEL') == '1'

ARQUIVO_PRODUTOS = SEED_PRODUTOS
ARQUIVO_USUARIOS = None if VERCEL_RUNTIME else SEED_USUARIOS

CAMINHO_USUARIOS_BLOB = 'usuarios.txt'
CAMINHO_PRODUTOS_BLOB = 'produtos.txt'


def hash_senha(senha):
    """Transforma a senha em um código SHA-256 para não salvar em texto puro."""
    texto = senha.strip().encode('utf-8')
    return hashlib.sha256(texto).hexdigest()


# ================= LEITURA E GRAVAÇÃO NOS ARQUIVOS TXT =================

def ler_arquivo_json(caminho):
    """Lê uma lista de dados de um arquivo TXT no formato JSON."""
    if not os.path.exists(caminho):
        with open(caminho, 'w', encoding='utf-8') as f:
            json.dump([], f, ensure_ascii=False, indent=2)
        return []

    try:
        with open(caminho, 'r', encoding='utf-8') as f:
            conteudo = f.read().strip()
            if not conteudo:
                return []
            return json.loads(conteudo)
    except (json.JSONDecodeError, FileNotFoundError):
        return []


def salvar_arquivo_json(caminho, dados):
    """Salva uma lista de dados no arquivo TXT no formato JSON."""
    temporario = f'{caminho}.tmp'
    with open(temporario, 'w', encoding='utf-8') as f:
        json.dump(dados, f, ensure_ascii=False, indent=2)
    os.replace(temporario, caminho)


def ler_produtos():
    if VERCEL_RUNTIME:
        produtos = _ler_lista_blob(CAMINHO_PRODUTOS_BLOB)
        if produtos is not None:
            return produtos
        # Primeiro acesso: copia o TXT que acompanha o deploy para o Blob durável.
        produtos = ler_arquivo_json(SEED_PRODUTOS)
        salvar_produtos(produtos)
        return produtos
    return ler_arquivo_json(ARQUIVO_PRODUTOS)


def salvar_produtos(produtos):
    if VERCEL_RUNTIME:
        _configurar_blob()
        from vercel.blob import sync as blob

        conteudo = json.dumps(produtos, ensure_ascii=False, indent=2).encode('utf-8')
        blob.put_blob(
            CAMINHO_PRODUTOS_BLOB,
            conteudo,
            access='private',
            allow_overwrite=True,
            content_type='text/plain; charset=utf-8',
            cache_control_max_age=60,
        )
        return
    salvar_arquivo_json(ARQUIVO_PRODUTOS, produtos)


def _ler_lista_blob(caminho):
    token, store_id = _configurar_blob()
    # Evita receber do cache uma versão anterior após cadastrar ou editar um item.
    url = f'https://{store_id}.private.blob.vercel-storage.com/{caminho}?v={time.time_ns()}'
    pedido = urllib.request.Request(
        url,
        headers={
            'Authorization': f'Bearer {token}',
            'Cache-Control': 'no-cache',
        },
    )
    try:
        with urllib.request.urlopen(pedido, timeout=20) as resposta:
            conteudo = resposta.read().decode('utf-8').strip()
    except urllib.error.HTTPError as erro:
        if erro.code == 404:
            return None
        raise RuntimeError(f'Não foi possível ler {caminho} do Blob privado.') from erro
    except urllib.error.URLError as erro:
        raise RuntimeError('Não foi possível conectar ao Blob privado da loja.') from erro

    if not conteudo:
        return []
    dados = json.loads(conteudo)
    if not isinstance(dados, list):
        raise RuntimeError(f'O arquivo {caminho} tem um formato inválido.')
    return dados


def ler_usuarios():
    if VERCEL_RUNTIME:
        token, store_id = _configurar_blob()
        url = f'https://{store_id}.private.blob.vercel-storage.com/{CAMINHO_USUARIOS_BLOB}'
        pedido = urllib.request.Request(
            url,
            headers={
                'Authorization': f'Bearer {token}',
                'Cache-Control': 'no-cache',
            },
        )
        try:
            with urllib.request.urlopen(pedido, timeout=15) as resposta:
                conteudo = resposta.read().decode('utf-8').strip()
        except urllib.error.HTTPError as erro:
            if erro.code == 404:
                return []
            raise RuntimeError('Não foi possível ler o arquivo privado de usuários.') from erro
        except urllib.error.URLError as erro:
            raise RuntimeError('Não foi possível conectar ao armazenamento privado de usuários.') from erro

        if not conteudo:
            return []
        dados = json.loads(conteudo)
        if not isinstance(dados, list):
            raise RuntimeError('O arquivo privado de usuários tem um formato inválido.')
        return dados
    return ler_arquivo_json(ARQUIVO_USUARIOS)


def salvar_usuarios(usuarios):
    if VERCEL_RUNTIME:
        _configurar_blob()
        from vercel.blob import sync as blob

        conteudo = json.dumps(usuarios, ensure_ascii=False, indent=2).encode('utf-8')
        blob.put_blob(
            CAMINHO_USUARIOS_BLOB,
            conteudo,
            access='private',
            allow_overwrite=True,
            content_type='text/plain',
            cache_control_max_age=60,
        )
        return
    salvar_arquivo_json(ARQUIVO_USUARIOS, usuarios)


def _configurar_blob():
    token = os.environ.get('BLOB_READ_WRITE_TOKEN') or os.environ.get('VERCEL_OIDC_TOKEN')
    store_id = os.environ.get('BLOB_STORE_ID', '').removeprefix('store_').lower()
    if not token or not store_id:
        raise RuntimeError('Configure as credenciais do Blob e BLOB_STORE_ID para acessar o Blob privado da loja.')
    return token, store_id


def gerar_proximo_id(lista):
    """Encontra o maior ID da lista e soma 1."""
    maior_id = 0
    for item in lista:
        item_id = item.get('id', 0)
        if isinstance(item_id, int) and item_id > maior_id:
            maior_id = item_id
    return maior_id + 1


# Garante que os dois arquivos existam ao iniciar o servidor
ler_produtos()
ler_usuarios()


# ================= ROTAS DE IMAGENS E PÁGINA INICIAL =================

@app.route('/static/img/produtos/<path:filename>')
def servir_imagem_produto(filename):
    """Entrega as imagens dos produtos quando o caminho começa com /static/img/produtos/."""
    caminho_imagem = os.path.join(PRODUTOS_IMG_DIR, filename)
    if os.path.isfile(caminho_imagem):
        return send_from_directory(PRODUTOS_IMG_DIR, filename)
    return jsonify({'erro': 'Imagem não encontrada.'}), 404


@app.route('/')
def index():
    """Entrega o site React compilado (se existir) ou mostra o status da API."""
    index_dist = os.path.join(FRONTEND_DIST, 'index.html')
    if os.path.isfile(index_dist):
        return send_from_directory(FRONTEND_DIST, 'index.html')

    return jsonify({
        'status': 'online',
        'sistema': 'Ranch 22 Country Store — API REST Flask',
        'frontend_dev': 'http://localhost:5173'
    }), 200


# ================= ENDPOINTS DA API (JSON) =================

def normalizar_categoria(valor):
    texto = str(valor or '').strip().lower()
    sem_acentos = ''.join(
        ch for ch in unicodedata.normalize('NFKD', texto)
        if not unicodedata.combining(ch)
    )
    return sem_acentos


def categorias_produto(produto):
    valores = produto.get('categorias')
    if not isinstance(valores, list) or len(valores) == 0:
        cat_unica = produto.get('categoria', '')
        valores = [cat_unica] if isinstance(cat_unica, str) else []
    if not all(isinstance(v, str) for v in valores):
        return []
    return list(dict.fromkeys(normalizar_categoria(v) for v in valores if v.strip()))


@app.route('/api/status', methods=['GET'])
def api_status():
    return jsonify({
        'status': 'online',
        'sistema': 'Ranch 22 Flask REST API',
        'total_produtos': len(ler_produtos()),
        'total_usuarios': len(ler_usuarios())
    }), 200


@app.route('/api/produtos', methods=['GET'])
def api_produtos():
    produtos = ler_produtos()
    categoria = normalizar_categoria(request.args.get('categoria', ''))
    termo = request.args.get('q', '').strip().lower()

    # Filtra por categoria (se foi informada)
    if categoria and categoria not in ['todos', 'todas']:
        produtos = [p for p in produtos if categoria in categorias_produto(p)]

    # Filtra por texto de busca (se foi informado)
    if termo:
        resultados = []
        for p in produtos:
            nome = str(p.get('nome', '')).lower()
            descricao = str(p.get('descricao', '')).lower()
            cat = ' '.join(categorias_produto(p))
            if termo in nome or termo in descricao or termo in cat:
                resultados.append(p)
        produtos = resultados

    return jsonify(produtos), 200


@app.route('/api/produtos', methods=['POST'])
def api_cadastrar_produto():
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip()
    preco = str(dados.get('preco', '')).strip()
    categorias = categorias_produto(dados)

    if not nome or not preco or not categorias:
        return jsonify({'erro': 'Campos nome, preco e categoria são obrigatórios.'}), 400

    imagens = dados.get('imagens')
    if not isinstance(imagens, list):
        imagens = []
    imagens = [str(item).strip() for item in imagens if str(item).strip()]
    imagem = str(dados.get('imagem', '')).strip()
    if imagem and not imagens:
        imagens = [imagem]
    if imagens:
        imagem = imagens[0]
    produtos = ler_produtos()
    novo_prod = {
        'id': gerar_proximo_id(produtos),
        'nome': nome,
        'preco': preco,
        'categoria': categorias[0],
        'categorias': categorias,
        'destaque': dados.get('destaque') is True,
        'imagem': imagem,
        'imagens': imagens,
        'descricao': str(dados.get('descricao', '')).strip()
    }

    produtos.append(novo_prod)
    salvar_produtos(produtos)
    return jsonify(novo_prod), 201


@app.route('/api/produtos/<int:produto_id>', methods=['PUT'])
def api_atualizar_produto(produto_id):
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip()
    preco = str(dados.get('preco', '')).strip()
    categorias = categorias_produto(dados)

    if not nome or not preco or not categorias:
        return jsonify({'erro': 'Campos nome, preco e categoria são obrigatórios.'}), 400

    produtos = ler_produtos()
    produto_encontrado = None
    for prod in produtos:
        if prod.get('id') == produto_id:
            prod['nome'] = nome
            prod['preco'] = preco
            prod['categoria'] = categorias[0]
            prod['categorias'] = categorias
            if 'destaque' in dados:
                prod['destaque'] = dados['destaque'] is True
            imagens = dados.get('imagens')
            if isinstance(imagens, list):
                imagens = [str(item).strip() for item in imagens if str(item).strip()]
                prod['imagens'] = imagens
                prod['imagem'] = imagens[0] if imagens else ''
            elif 'imagem' in dados:
                prod['imagem'] = str(dados.get('imagem', '')).strip()
                prod['imagens'] = [prod['imagem']] if prod['imagem'] else []
            prod['descricao'] = str(dados.get('descricao', prod.get('descricao', ''))).strip()
            produto_encontrado = prod
            break

    if not produto_encontrado:
        return jsonify({'erro': 'Produto não encontrado.'}), 404

    salvar_produtos(produtos)
    return jsonify(produto_encontrado), 200


@app.route('/api/produtos/<int:produto_id>', methods=['DELETE'])
def api_excluir_produto(produto_id):
    produtos = ler_produtos()
    restantes = [p for p in produtos if p.get('id') != produto_id]
    if len(restantes) == len(produtos):
        return jsonify({'erro': 'Produto não encontrado.'}), 404
    salvar_produtos(restantes)
    return jsonify({'sucesso': True, 'id': produto_id}), 200


@app.route('/api/login', methods=['POST'])
def api_login():
    dados = request.get_json(silent=True) or {}
    email = str(dados.get('email', '')).strip().lower()
    senha = str(dados.get('senha', '')).strip()

    usuarios = ler_usuarios()
    hash_enviado = hash_senha(senha)

    usuario_encontrado = None
    for u in usuarios:
        mesmo_email = u.get('email', '').lower() == email
        mesma_senha = u.get('senha_hash') == hash_enviado or u.get('senha') == senha
        if mesmo_email and mesma_senha:
            usuario_encontrado = u
            break

    if not usuario_encontrado:
        return jsonify({'erro': 'Usuário não existe.'}), 401

    return jsonify({
        'sucesso': True,
        'usuario': {
            'id': usuario_encontrado['id'],
            'nome': usuario_encontrado['nome'],
            'email': usuario_encontrado['email'],
            'tipo': usuario_encontrado.get('tipo', 'cliente')
        }
    }), 200


@app.route('/api/cadastro', methods=['POST'])
def api_cadastro():
    dados = request.get_json(silent=True) or {}
    nome = str(dados.get('nome', '')).strip() or 'Cliente'
    email = str(dados.get('email', '')).strip().lower()
    senha = str(dados.get('senha', '')).strip()

    if not email or len(senha) < 6:
        return jsonify({'erro': 'Dados inválidos ou incompletos.'}), 400

    usuarios = ler_usuarios()
    for u in usuarios:
        if u.get('email', '').lower() == email:
            return jsonify({'erro': 'E-mail já existente.'}), 409

    novo_usuario = {
        'id': gerar_proximo_id(usuarios),
        'nome': nome,
        'email': email,
        'senha_hash': hash_senha(senha),
        'tipo': 'cliente',
        'criado_em': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    }

    usuarios.append(novo_usuario)
    salvar_usuarios(usuarios)
    return jsonify({
        'sucesso': True,
        'usuario': {
            'id': novo_usuario['id'],
            'nome': novo_usuario['nome'],
            'email': novo_usuario['email'],
            'tipo': novo_usuario['tipo'],
            'criado_em': novo_usuario['criado_em']
        }
    }), 201


if __name__ == '__main__':
    print("=" * 60)
    print("  RANCH 22 COUNTRY STORE — API FLASK")
    print("=" * 60)
    print(f"  * Produtos: {'produtos.txt no Vercel Blob privado' if VERCEL_RUNTIME else ARQUIVO_PRODUTOS}")
    print(f"  * Usuários: {'Vercel Blob privado' if VERCEL_RUNTIME else ARQUIVO_USUARIOS}")
    print("  * Servidor: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(host='0.0.0.0', port=5000, debug=True)
