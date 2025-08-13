let nomes = [];
solicitacao = "";

while (true) {

   solicitacao = prompt(`Digite um nome: 
(digite "sair" para sair)
`).toLowerCase()

    if (solicitacao === "sair") {
        break;
    }
    
    nomes.push(solicitacao);
}

for (let i = 0; i < nomes.length; i++) {
        console.log(`${i+1}: ${nomes[i]}`);
    }

for (nome of nomes) {
    alert(`Seja bem vindo(a), ${nome}!`)
}