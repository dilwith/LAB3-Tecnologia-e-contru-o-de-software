// Exercício 2: Uso de Classe com Atributos, Construtor e Métodos
class Aluno {
    constructor(nome, idade, curso, notaFinal) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.notaFinal = notaFinal;
    }

    isAprovado() {
        return this.notaFinal >= 7;
    }

    toString() {
        return `Nome: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota Final: ${this.notaFinal}`;
    }
}

// Armazenamento em memória (array de objetos)
let alunos = [];
let editando = false;
let alunoIdEditando = null;

// Elementos do DOM
const form = document.getElementById('aluno-form');
const alunoIdInput = document.getElementById('aluno-id');
const nomeInput = document.getElementById('nome');
const idadeInput = document.getElementById('idade');
const cursoInput = document.getElementById('curso');
const notaFinalInput = document.getElementById('notaFinal');
const tabelaCorpo = document.getElementById('alunos-tabela-corpo');
const relatoriosResultado = document.getElementById('relatorios-resultado');

// Exercício 3: Eventos, Funções Anônimas e Arrow Functions
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = nomeInput.value;
    const idade = parseInt(idadeInput.value);
    const curso = cursoInput.value;
    const notaFinal = parseFloat(notaFinalInput.value);

    if (editando) {
        // Editar aluno
        const index = alunos.findIndex(aluno => aluno.id === alunoIdEditando);
        if (index !== -1) {
            alunos[index].nome = nome;
            alunos[index].idade = idade;
            alunos[index].curso = curso;
            alunos[index].notaFinal = notaFinal;
            alert('Aluno editado com sucesso!');
        }
        editando = false;
        alunoIdEditando = null;
    } else {
        // Adicionar novo aluno
        const novoAluno = new Aluno(nome, idade, curso, notaFinal);
        // Adicionando um ID simples para facilitar a edição/exclusão
        novoAluno.id = Date.now(); 
        alunos.push(novoAluno);
        alert('Aluno cadastrado com sucesso!');
    }

    form.reset();
    renderizarTabela();
});

const renderizarTabela = () => {
    tabelaCorpo.innerHTML = '';
    alunos.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${aluno.nome}</td>
            <td>${aluno.idade}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.notaFinal}</td>
            <td>
                <button onclick="editarAluno(${aluno.id})">Editar</button>
                <button onclick="excluirAluno(${aluno.id})">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(tr);
    });
};

const editarAluno = (id) => {
    const aluno = alunos.find(a => a.id === id);
    if (aluno) {
        nomeInput.value = aluno.nome;
        idadeInput.value = aluno.idade;
        cursoInput.value = aluno.curso;
        notaFinalInput.value = aluno.notaFinal;
        
        editando = true;
        alunoIdEditando = id;
    }
};

const excluirAluno = (id) => {
    alunos = alunos.filter(aluno => aluno.id !== id);
    renderizarTabela();
    alert('Aluno excluído com sucesso!');
};

// Exercício 4: Relatórios com filter, map, reduce, sort
document.getElementById('btn-aprovados').addEventListener('click', () => {
    const aprovados = alunos.filter(aluno => aluno.isAprovado());
    let resultado = '<h3>Alunos Aprovados (Nota >= 7)</h3>';
    if (aprovados.length > 0) {
        resultado += '<ul>';
        aprovados.forEach(aluno => {
            resultado += `<li>${aluno.toString()}</li>`;
        });
        resultado += '</ul>';
    } else {
        resultado += '<p>Nenhum aluno aprovado.</p>';
    }
    relatoriosResultado.innerHTML = resultado;
});

document.getElementById('btn-media-notas').addEventListener('click', () => {
    if (alunos.length === 0) {
        relatoriosResultado.innerHTML = '<p>Não há alunos para calcular a média das notas.</p>';
        return;
    }
    const totalNotas = alunos.reduce((acc, aluno) => acc + aluno.notaFinal, 0);
    const media = totalNotas / alunos.length;
    relatoriosResultado.innerHTML = `<h3>Média das Notas Finais</h3><p>${media.toFixed(2)}</p>`;
});

document.getElementById('btn-media-idades').addEventListener('click', () => {
    if (alunos.length === 0) {
        relatoriosResultado.innerHTML = '<p>Não há alunos para calcular a média das idades.</p>';
        return;
    }
    const totalIdades = alunos.reduce((acc, aluno) => acc + aluno.idade, 0);
    const media = totalIdades / alunos.length;
    relatoriosResultado.innerHTML = `<h3>Média das Idades</h3><p>${media.toFixed(1)}</p>`;
});

document.getElementById('btn-ordenar-nomes').addEventListener('click', () => {
    const nomesOrdenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome)).map(aluno => aluno.nome);
    let resultado = '<h3>Nomes dos Alunos em Ordem Alfabética</h3>';
    if (nomesOrdenados.length > 0) {
        resultado += '<ul>';
        nomesOrdenados.forEach(nome => {
            resultado += `<li>${nome}</li>`;
        });
        resultado += '</ul>';
    } else {
        resultado += '<p>Nenhum aluno cadastrado.</p>';
    }
    relatoriosResultado.innerHTML = resultado;
});

document.getElementById('btn-alunos-por-curso').addEventListener('click', () => {
    const contagemCursos = alunos.reduce((acc, aluno) => {
        acc[aluno.curso] = (acc[aluno.curso] || 0) + 1;
        return acc;
    }, {});

    let resultado = '<h3>Quantidade de Alunos por Curso</h3>';
    if (Object.keys(contagemCursos).length > 0) {
        resultado += '<ul>';
        for (const curso in contagemCursos) {
            resultado += `<li>${curso}: ${contagemCursos[curso]}</li>`;
        }
        resultado += '</ul>';
    } else {
        resultado += '<p>Nenhum aluno cadastrado.</p>';
    }
    relatoriosResultado.innerHTML = resultado;
});


// Inicializa a tabela
renderizarTabela();
