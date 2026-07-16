// Seleciona o elemento HTML que possui o id "display"
// Esse será o visor da calculadora
let display = document.getElementById("display");

// Armazena toda a expressão digitada pelo usuário
// Exemplo: "10+5*2"
let currentInput = "";


// Função responsável por adicionar números ao visor
function appendNumber(value) {

    // Acrescenta o número clicado ao final da expressão
    currentInput += value;

    // Atualiza o visor da calculadora
    display.textContent = currentInput;
}


// Função responsável por adicionar operadores (+, -, *, /)
function appendOperator(operator) {

    // Impede que a expressão comece com +, * ou /
    // Apenas o operador "-" é permitido no início
    if (currentInput === "" && operator !== "-") return;

    // Adiciona o operador ao final da expressão
    currentInput += operator;

    // Atualiza o visor
    display.textContent = currentInput;
}


// Função que realiza o cálculo da expressão
function calculate() {

    try {

        // O eval() interpreta a expressão matemática
        // Exemplo: "10+5*2" -> 20
        let result = eval(currentInput);

        // Verifica se o resultado possui casas decimais
        if (!Number.isInteger(result)) {

            // Caso tenha, exibe apenas duas casas decimais
            result = result.toFixed(2);
        }

        // Salva o resultado para permitir novos cálculos
        currentInput = result.toString();

        // Exibe o resultado no visor
        display.textContent = currentInput;

    } catch (error) {

        // Caso a expressão seja inválida, mostra "Erro"
        display.textContent = "Erro";

        // Limpa a expressão armazenada
        currentInput = "";
    }
}


// Função que limpa completamente a calculadora
function clearDisplay() {

    // Apaga a expressão armazenada
    currentInput = "";

    // Limpa o visor da calculadora
    display.textContent = "";
}