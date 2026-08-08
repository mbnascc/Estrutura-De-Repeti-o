'use strict'

const botaoCriar = document . getElementById ('criar')

function criarCaixa (numero) { 

    const caixaContainer = document .createElement ('div')
    const caixaNumero = document .createElement ('div')

    caixa.className = 'caixa'
    caixaNumero.textContent = numero

    caixaContainer.append(caixa)
    return caixaContainer
}

function adicionarCaixa () {
    const container = document.getElementById ('container')

    for (let i=1; i<=100; i++) {
        const caixa = criarCaixa (i)
        container.append (caixa)
    }

    

}

botaoCriar.addEventListener('click', adicionarCaixa)

