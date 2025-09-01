// Simulação de banco de dados usando localStorage

// Usuários
function criarUsuario(nome, email, senha) {
    let usuarios = JSON.parse(localStorage.getItem('usuarios') || '{}');
    
    if (usuarios[email]) {
        return false; // Usuário já existe
    }
    
    usuarios[email] = {
        nome: nome,
        email: email,
        senha: senha, // Em app real, usar hash!
        dataCriacao: new Date().toISOString()
    };
    
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    return true;
}

function fazerLoginUsuario(email, senha) {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '{}');
    const usuario = usuarios[email];
    
    if (usuario && usuario.senha === senha) {
        return usuario;
    }
    
    return null;
}

// Tarefas
function salvarTarefa(email, tarefa) {
    let tarefas = JSON.parse(localStorage.getItem(`tarefas_${email}`) || '[]');
    tarefas.push(tarefa);
    localStorage.setItem(`tarefas_${email}`, JSON.stringify(tarefas));
}

function obterTarefas(email) {
    return JSON.parse(localStorage.getItem(`tarefas_${email}`) || '[]');
}

// Flashcards
function salvarFlashcard(email, flashcard) {
    let flashcards = JSON.parse(localStorage.getItem(`flashcards_${email}`) || '[]');
    flashcards.push(flashcard);
    localStorage.setItem(`flashcards_${email}`, JSON.stringify(flashcards));
}

function obterFlashcards(email) {
    return JSON.parse(localStorage.getItem(`flashcards_${email}`) || '[]');
}

// Resumos
function salvarResumo(email, resumo) {
    let resumos = JSON.parse(localStorage.getItem(`resumos_${email}`) || '[]');
    resumos.push(resumo);
    localStorage.setItem(`resumos_${email}`, JSON.stringify(resumos));
}

function obterResumos(email) {
    return JSON.parse(localStorage.getItem(`resumos_${email}`) || '[]');
}