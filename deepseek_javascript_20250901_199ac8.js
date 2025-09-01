// Variáveis globais
let usuarioAtual = null;
let timerPomodoro = null;
let tempoRestante = 1500; // 25 minutos em segundos

// Navegação
function mostrarSecao(secaoId) {
    // Remove classe active de todas as seções
    document.querySelectorAll('.secao').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Remove classe active de todos os botões
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Adiciona classe active à seção e botão selecionados
    document.getElementById(secaoId).classList.add('active');
    document.querySelector(`.nav-btn[onclick="mostrarSecao('${secaoId}')"]`).classList.add('active');
    
    // Atualiza estatísticas se for o dashboard
    if (secaoId === 'dashboard') {
        atualizarEstatisticas();
    }
    
    // Carrega dados específicos da seção
    if (secaoId === 'tarefas') carregarTarefas();
    if (secaoId === 'flashcards') carregarFlashcards();
    if (secaoId === 'resumos') carregarResumos();
}

// Tarefas
function adicionarTarefa() {
    const texto = document.getElementById('novaTarefa').value;
    const materia = document.getElementById('tarefaMateria').value;
    const prazo = document.getElementById('tarefaPrazo').value;
    
    if (!texto) {
        alert('Digite uma tarefa!');
        return;
    }
    
    const tarefa = {
        id: Date.now(),
        texto: texto,
        materia: materia,
        prazo: prazo,
        concluida: false,
        dataCriacao: new Date().toISOString()
    };
    
    // Salva no banco de dados simulado
    salvarTarefa(usuarioAtual.email, tarefa);
    
    // Limpa o campo
    document.getElementById('novaTarefa').value = '';
    document.getElementById('tarefaMateria').value = '';
    document.getElementById('tarefaPrazo').value = '';
    
    // Recarrega a lista
    carregarTarefas();
    atualizarEstatisticas();
}

function carregarTarefas() {
    const tarefas = obterTarefas(usuarioAtual.email);
    const lista = document.getElementById('listaTarefas');
    
    lista.innerHTML = '';
    
    tarefas.forEach(tarefa => {
        const div = document.createElement('div');
        div.className = 'item-lista';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>${tarefa.texto}</strong>
                    ${tarefa.materia ? `<br><small>Matéria: ${tarefa.materia}</small>` : ''}
                    ${tarefa.prazo ? `<br><small>Prazo: ${new Date(tarefa.prazo).toLocaleDateString()}</small>` : ''}
                </div>
                <button onclick="concluirTarefa(${tarefa.id})" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">
                    ✓
                </button>
            </div>
        `;
        lista.appendChild(div);
    });
}

function concluirTarefa(id) {
    // Implementar lógica de conclusão
    console.log('Tarefa concluída:', id);
    carregarTarefas();
    atualizarEstatisticas();
}

// Flashcards
function adicionarFlashcard() {
    const pergunta = document.getElementById('flashPergunta').value;
    const resposta = document.getElementById('flashResposta').value;
    
    if (!pergunta || !resposta) {
        alert('Preencha pergunta e resposta!');
        return;
    }
    
    const flashcard = {
        id: Date.now(),
        pergunta: pergunta,
        resposta: resposta,
        dataCriacao: new Date().toISOString()
    };
    
    salvarFlashcard(usuarioAtual.email, flashcard);
    
    document.getElementById('flashPergunta').value = '';
    document.getElementById('flashResposta').value = '';
    
    carregarFlashcards();
    atualizarEstatisticas();
}

function carregarFlashcards() {
    const flashcards = obterFlashcards(usuarioAtual.email);
    const lista = document.getElementById('listaFlashcards');
    
    lista.innerHTML = '';
    
    flashcards.forEach(card => {
        const div = document.createElement('div');
        div.className = 'item-lista';
        div.innerHTML = `
            <div>
                <strong>P: ${card.pergunta}</strong>
                <br>
                <span>R: ${card.resposta}</span>
            </div>
        `;
        lista.appendChild(div);
    });
}

// Resumos
function adicionarResumo() {
    const titulo = document.getElementById('resumoTitulo').value;
    const materia = document.getElementById('resumoMateria').value;
    const conteudo = document.getElementById('resumoConteudo').value;
    
    if (!titulo || !conteudo) {
        alert('Preencha título e conteúdo!');
        return;
    }
    
    const resumo = {
        id: Date.now(),
        titulo: titulo,
        materia: materia,
        conteudo: conteudo,
        dataCriacao: new Date().toISOString()
    };
    
    salvarResumo(usuarioAtual.email, resumo);
    
    document.getElementById('resumoTitulo').value = '';
    document.getElementById('resumoMateria').value = '';
    document.getElementById('resumoConteudo').value = '';
    
    carregarResumos();
    atualizarEstatisticas();
}

function carregarResumos() {
    const resumos = obterResumos(usuarioAtual.email);
    const lista = document.getElementById('listaResumos');
    
    lista.innerHTML = '';
    
    resumos.forEach(resumo => {
        const div = document.createElement('div');
        div.className = 'item-lista';
        div.innerHTML = `
            <div>
                <strong>${resumo.titulo}</strong>
                ${resumo.materia ? `<br><small>Matéria: ${resumo.materia}</small>` : ''}
                <br>
                <p>${resumo.conteudo.substring(0, 100)}...</p>
                <small>Criado em: ${new Date(resumo.dataCriacao).toLocaleDateString()}</small>
            </div>
        `;
        lista.appendChild(div);
    });
}

// Pomodoro Timer
function iniciarPomodoro() {
    if (timerPomodoro) clearInterval(timerPomodoro);
    
    timerPomodoro = setInterval(() => {
        tempoRestante--;
        
        const minutos = Math.floor(tempoRestante / 60);
        const segundos = tempoRestante % 60;
        
        document.getElementById('timer').textContent = 
            `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
        
        if (tempoRestante === 0) {
            clearInterval(timerPomodoro);
            alert('Tempo esgotado! Hora da pausa.');
        }
    }, 1000);
}

function pausarPomodoro() {
    if (timerPomodoro) {
        clearInterval(timerPomodoro);
        timerPomodoro = null;
    }
}

function resetarPomodoro() {
    pausarPomodoro();
    tempoRestante = 1500;
    document.getElementById('timer').textContent = '25:00';
}

// Estatísticas
function atualizarEstatisticas() {
    const tarefas = obterTarefas(usuarioAtual.email);
    const flashcards = obterFlashcards(usuarioAtual.email);
    const resumos = obterResumos(usuarioAtual.email);
    
    document.getElementById('totalTarefas').textContent = tarefas.length;
    document.getElementById('totalFlashcards').textContent = flashcards.length;
    document.getElementById('totalResumos').textContent = resumos.length;
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se usuário está logado
    const usuarioSalvo = localStorage.getItem('usuarioLogado');
    if (usuarioSalvo) {
        usuarioAtual = JSON.parse(usuarioSalvo);
        document.getElementById('userName').textContent = usuarioAtual.nome;
        mostrarTela('mainScreen');
    }
    
    // Configura calculadora
    configurarCalculadora();
});

function configurarCalculadora() {
    const display = document.getElementById('calcDisplay');
    const botoes = document.querySelectorAll('.calc-buttons button');
    
    botoes.forEach(botao => {
        botao.addEventListener('click', function() {
            const valor = this.textContent;
            
            switch(valor) {
                case '=':
                    try {
                        display.value = eval(display.value);
                    } catch {
                        display.value = 'Erro';
                    }
                    break;
                case 'C':
                    display.value = '';
                    break;
                case '√':
                    display.value = Math.sqrt(eval(display.value));
                    break;
                case '^':
                    display.value += '**';
                    break;
                case '()':
                    // Lógica para parênteses
                    break;
                default:
                    display.value += valor;
            }
        });
    });
}