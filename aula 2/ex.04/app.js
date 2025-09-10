let idade = parseInt(prompt("informe sua idade segurança"));
let acompanhante = false;
if(idade >= 18){
    alert("Pode entrar")
} else if(idade >=16 && acompanhante == true){
    alert("Pode entrar acompanhado")
}
else{
alert("bloqueado")
}
