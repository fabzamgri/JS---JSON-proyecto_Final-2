async function cargarNoticias() {
    const contenedor = document.querySelector('#contenedor-noticias');
    
    try {
        const respuesta = await fetch('JSON/noticias.json');
        const datos = await respuesta.json();
        
        contenedor.innerHTML = '';

        datos.forEach(noticia => {
            const art = document.createElement('article');
            art.className = 'Main-article-1'; 

            if (noticia.importante === true) {
                art.setAttribute('data-destacado', 'si'); 
            }

            art.innerHTML = `
                <header>
                    <h3>${noticia.titulo}</h3>
                </header>
                <div>
                    <p>${noticia.contenido}</p>
                    ${noticia.imagen ? `<img src="${noticia.imagen}" class="img-noticia">` : ''}
                </div>
                <footer>
                    <hr>
                    <p>Categoría: ${noticia.categoria} | Fecha: ${noticia.fecha}</p>
                </footer>
            `;

            contenedor.appendChild(art);
        });

    } catch (error) {
        console.log("Hubo un error en la carga:", error);
    }
}

const boton = document.querySelector('#btn-destacar');

if (boton) {
    boton.addEventListener('click', () => {

        const todosLosArticulos = document.querySelectorAll('#contenedor-noticias article');

        for (let i = 0; i < todosLosArticulos.length; i++) {
            if (todosLosArticulos[i].getAttribute('data-destacado') === 'si') {
                todosLosArticulos[i].classList.toggle('noticia-destacada');
            }
        }
    });
}

cargarNoticias();