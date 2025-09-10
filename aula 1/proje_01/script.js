let nome = "Laís";
let idade = 32;
let nota = 6;

console.log("Olá Mundo! Estou aqui MeuNOme");
console.log("Olá Mundo! Estou aqui " + nome + "idade: " + idade);

console.log("Daqui a 5 anos terei: " + (idade + 5));

// Template String

console.log(` Hoje tenho ${idade} anos e Daqui a 5 anos terei ${idade + 5}`);

console.log("Hoje tenho" + idade + " anos e Daqui a 5 anos terei " + (idade + 5));


//Condicional If
if (idade > 18) {
    console.log("você é maior de idade" + idade)

}

// If e elseif e else
if (nota >= 7) {
    console.log(`Aprovado - nota final ${nota}`);
} else if (nota >= 5) {
    console.log(`Recuperação 😢 = nota final ${nota}`);
}

else {
    console.log(`Reprovado - Nota ${nota}`);
}
let pi = 3.14

console.log(pi);

pi = 62;

console.log(pi);


let n1, n2, n3;

n1 = 10
n2 = 3
n3 = 8
media = (n1 + n2 + n3) / 3

console.log("A média é " + media);

