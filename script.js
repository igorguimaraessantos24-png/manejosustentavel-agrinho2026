// Seleciona os elementos do DOM
const checkboxes = document.querySelectorAll('.pratica-check');
const pontuacaoElemento = document.getElementById('pontuacao');
const mensagemElemento = document.getElementById('mensagem-feedback');

// Função para calcular os pontos
function calcularSustentabilidade() {
    let totalPontos = 0;

    // Passa por cada checkbox para ver se está marcado
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            // Converte o valor de string para número e soma
            totalPontos += parseInt(checkbox.getAttribute('data-pontos'));
        }
    });

    // Atualiza o texto na tela
    pontuacaoElemento.textContent = totalPontos;

    // Altera a mensagem baseado nos pontos obtidos
    if (totalPontos === 0) {
        mensagemElemento.textContent = "Comece a selecionar as práticas para ver o impacto!";
        mensagemElemento.style.color = "#333";
    } else if (totalPontos > 0 && totalPontos < 65) {
        mensagemElemento.textContent = "Bom começo! Mas a propriedade ainda pode ser mais sustentável.";
        mensagemElemento.style.color = "#d97706"; // Laranja
    } else {
        mensagemElemento.textContent = "Parabéns! Excelente manejo sustentável. Solo e água protegidos!";
        mensagemElemento.style.color = "#15803d"; // Verde escuro
    }
}

// Adiciona um evento de clique para cada checkbox
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', calcularSustentabilidade);
});