document.addEventListener('DOMContentLoaded', function(){
    const botaoDeAcessibilidade = document.getElementById('Botao-Acessibilidade');
    const opcoespcoesDeAcessibilidade = document.getElementById('Opcoes-Acessibilidade');

    botaoDeAcessibilidade.addEventListener('click', function(){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao')
     })

    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');
    
    tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })
    diminuiFonteBotao.addEventListener("click", function(){
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })
})

ScrollReveal().reveal('#inicio', {delay: 500});
ScrollReveal().reveal('#tropicalia', {delay: 500});
ScrollReveal().reveal('#galeria', {delay: 500});
ScrollReveal().reveal('#contato', {delay: 500});