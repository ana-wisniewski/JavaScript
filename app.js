const btnTema = document.querySelector("#btn-tema");

btnTema.addEventListener('click' ,() => {

    document.body.classList.toggle('dark');

    const modoEscuro = document.body.classList.contains('dark');

    btnTema.textContent = modoEscuro ? 'Modo Claro' : 'Modo Escuro';

    console.log('Modo Escuro Ativado');
});

/* Perfil ocultar e Mostrar*/

const btnToggleInfo = document.querySelector('#btn-toggle-info');
const infoCorpo     = document.querySelector('#info-corpo');

btnToggleInfo.addEventListener('click', () => {

    const visivel = infoCorpo.style.display !== 'none';

    if(visivel){
        infoCorpo.style.display = 'none'
        btnToggleInfo.textContent = 'Mostrar';
    } else {
        infoCorpo.style.display = 'block';
        btnToggleInfo.E=textContent = 'Ocultar';
    }

    console.log('Informações Visiveis ${!visivel}');
});