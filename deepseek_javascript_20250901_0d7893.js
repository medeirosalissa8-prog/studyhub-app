// Funções de autenticação
function mostrarLogin() {
    document.getElementById('loginScreen').classList.add('active');
    document.getElementById('registerScreen').classList.remove('active');
}

function mostrarRegistro() {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('registerScreen').classList.add('active');
}

function fazerLogin() {
    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;
    
    if (!email || !senha) {
        alert('Preencha todos os campos!');
        return;
    }
    
    const usuario = fazerLoginUsuario(email, senha);
    
    if (usuario) {
        usuarioAtual = usuario;
        localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
        document.getElementById('userName').textContent = usuario.nome;
        mostrarTela('mainScreen');
        atualizarEstatisticas();
    } else {
        alert('Email ou senha incorretos!');
    }
}

function criarConta() {
    const nome = document.getElementById('registerNome').value;
    const email = document.getElementById('registerEmail').value;
    const senha = document.getElementById('registerSenha').value;
    
    if (!nome || !email || !senha) {
        alert('Preencha todos os campos!');
        return;
    }
    
    const sucesso = criarUsuario(nome, email, senha);
    
    if (sucesso) {
        alert('Conta criada com sucesso! Faça login.');
        mostrarLogin();
    } else {
        alert('Este email já está em uso!');
    }
}

function sair() {
    usuarioAtual = null;
    localStorage.removeItem('usuarioLogado');
    mostrarTela('loginScreen');
}

function mostrarTela(telaId) {
    document.querySelectorAll('.screen').forEach(tela => {
        tela.classList.remove('active');
    });
    document.getElementById(telaId).classList.add('active');
}