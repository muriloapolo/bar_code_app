// 14088997 897632 017 240906 3012510 028544207E

const barCode = {
    //dve  125
    '173537': 'DVE 20*25 125f',
    '173538': 'DVE 25*30 125f',
    '173539': 'DVE 28*35 125f',
    '173542': 'DVE 35*43 125f',
    //dvm 125
    '827157': 'DVM 20*25 125f',
    '145651': 'DVM 20*25 125f-',
    '897632': 'DVM 25*30 125f',
    '808448': 'DVM 25*30 125f-',
    '157212': 'DVM 28*35 125f',
    // dve 100
    '173605': 'DVE 8X10 100f',
    '173606': 'DVE 10X12 100f',
    '173607': 'DVE 14X11 100f',
    '173608': 'DVE 35X43 100f',
    // dvm 100
    '141115': 'DVM 8X10 100f',
    '828509': 'DVM 10X12 100f',


    //  UNIDADE x CAIXA
    '14088997': 'UN',
    '16088997': 'CX',

}
//CRIA  O OBJETO COMPLETO
const dataTipe = new Object();
/*
Funções aleatórias de formatação
Temporárias neste arquivo
*/

function contarItens(array) {
    let contagem = {};

    // Contar cada item no array
    array.forEach(item => {
        if (contagem[item]) {
            contagem[item]++;
        } else {
            contagem[item] = 1;
        }
    });

    // Criar um novo array com os itens e suas contagens
    let resultado = [];

    for (let item in contagem) {
        resultado.push(`${contagem[item]} un: ${item} `);
    }

    return resultado;
}

// Exemplo de uso:



