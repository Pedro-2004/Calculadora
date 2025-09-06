// Função que insere os números no visor da calculadora.
// Ela pega o valor atual do campo "resultado" e concatena (acrescenta)
// o novo número digitado ao final. Assim se eu quiser digitar um número 
// tipo 12345 eu consigo, por causa da concatenização.
function insert(num){
    // A variável (numero) pega o valor atual que tiver no campo resultado
    let numero = document.getElementById("resultado").innerHTML;

    // Concatena o valor atual do campo resultado com um novo número que está guardado na variavel (num)
    document.getElementById("resultado").innerHTML = numero + num;

}


// Função que limpa completamente o visor da calculadora

function clean(){
    // Substitui o conteúdo atual do elemento "resultado" por uma string vazia,
    // apagando todos os números exibidos no visor.

    document.getElementById("resultado").innerHTML = "";
}

// Função que apagar um número por vez

function back(){
    // a variavel resultado recebe o elemento do resultado no caso o número digitado.
    let resultado = document.getElementById("resultado").innerHTML;

    // Aqui usamos o método substring(), que serve para pegar apenas uma parte (sub-string) de um texto (string).
    // O primeiro parâmetro (0) é a posição inicial onde queremos começar a pegar os caracteres.
    // O segundo parâmetro (resultado.length - 1) é a posição final, mas sem incluir ela.
    // Isso significa que estamos pedindo: "pegue os caracteres do índice 0 até o penúltimo da string".
    // Exemplo prático: 
    // - Se resultado = "1234", resultado.length = 4
    // - Então substring(0, 3) retorna "123" (remove o último dígito).
    // Resumindo: esse comando apaga o último número/valor que o usuário digitou no visor da calculadora. 
    document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length -1);
}

function calcular(){
   // A variável "resultado" guarda o conteúdo atual que está dentro do elemento com id="resultado"
    let resultado = document.getElementById("resultado").innerHTML;

    // Verifica se o visor da calculadora (elemento com id "resultado") contém algum valor
    
if(resultado){

    // Se o visor não estiver vazio, usa eval() para interpretar a string como código JavaScript
    // e calcular o valor da expressão matemática. 
    // Exemplo: se resultado = "2+3*4", eval("2+3*4") retorna 14

    document.getElementById("resultado").innerHTML = eval(resultado);
} 
else {
    // Se o visor estiver vazio (nenhum número ou operação digitada),
    // exibe uma mensagem informando que não há nada para calcular.
    // Isso evita erros ao tentar executar eval() em uma string vazia
    document.getElementById("resultado").innerHTML = "Nada....";
}
}

function trocarConteudo(){
    document.getElementById("mensagem").innerHTML = "Vai toma no......";
}