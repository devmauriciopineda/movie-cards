/**
 * CinePedia - Aplicación de Tarjetas de Películas (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Estado de la Aplicación
    let moviesState = [];

    // 2. Referencias a elementos del DOM
    const moviesGrid = document.getElementById('movies-grid');
    const emptyState = document.getElementById('empty-state');
    const counterText = document.getElementById('counter-text');
    const restoreBtn = document.getElementById('restore-btn');
    const emptyRestoreBtn = document.getElementById('empty-restore-btn');

    // 3. Inicialización: Cargar datos desde JSON
    async function init() {
        try {
            const response = await fetch('movies.json');
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            moviesState = await response.json();
            render();
        } catch (error) {
            console.error('Error al cargar movies.json:', error);
            counterText.textContent = 'Error al cargar datos';
        }
    }

    // 4. Renderizado principal de la UI
    function render(isRestoring = false) {
        // Limpiar el contenedor
        moviesGrid.innerHTML = '';

        // Filtrar películas visibles según el parámetro booleano 'visible'
        const visibleMovies = moviesState.filter(movie => movie.visible !== false);
        const totalMovies = moviesState.length;

        // Actualizar contador de visibilidad
        counterText.textContent = `Mostrando ${visibleMovies.length} de ${totalMovies} películas`;

        // Control del estado vacío
        if (visibleMovies.length === 0) {
            emptyState.classList.remove('hidden');
            moviesGrid.style.display = 'none';
        } else {
            emptyState.classList.add('hidden');
            moviesGrid.style.display = 'grid';

            // Crear y agregar tarjetas para películas visibles
            visibleMovies.forEach(movie => {
                const cardElement = createMovieCard(movie, isRestoring);
                moviesGrid.appendChild(cardElement);
            });
        }
    }

    // 5. Creación de la Tarjeta HTML para una película
    function createMovieCard(movie, animatePop = false) {
        const card = document.createElement('article');
        card.className = `movie-card ${animatePop ? 'appearing' : ''}`;
        card.dataset.id = movie.id;

        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${movie.poster}" alt="Póster de ${movie.title}" class="movie-poster" loading="lazy">
                <div class="poster-overlay"></div>
                <div class="card-badges">
                    <span class="badge badge-year">${movie.year}</span>
                    <span class="badge badge-country">${movie.country}</span>
                </div>
            </div>
            
            <div class="card-body">
                <div>
                    <h2 class="movie-title">${movie.title}</h2>
                    <div class="movie-meta">
                        <div class="meta-item">
                            <span class="meta-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.934a.5.5 0 0 0-.777-.416L16 11"/>
                                    <rect width="14" height="12" x="2" y="6" rx="2"/>
                                </svg>
                            </span>
                            <span>Director: <strong class="meta-value">${movie.director}</strong></span>
                        </div>
                    </div>
                </div>
                
                <button class="btn btn-delete" title="Ocultar película de la lista">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M3 6h18"/>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        <line x1="10" x2="10" y1="11" y2="17"/>
                        <line x1="14" x2="14" y1="11" y2="17"/>
                    </svg>
                    Ocultar tarjeta
                </button>
            </div>
        `;

        // Event listener para el botón Ocultar/Eliminar de esta tarjeta
        const deleteBtn = card.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => hideMovieCard(movie.id, card));

        return card;
    }

    // 6. Ocultar una película individual (visible = false) con animación
    function hideMovieCard(movieId, cardElement) {
        // Aplicar animación CSS de salida
        cardElement.classList.add('hiding');

        // Esperar a que la animación de salida termine antes de cambiar el estado
        setTimeout(() => {
            const targetMovie = moviesState.find(m => m.id === movieId);
            if (targetMovie) {
                targetMovie.visible = false;
                render();
            }
        }, 300);
    }

    // 7. Restaurar todas las películas (visible = true)
    function restoreAllMovies() {
        let hasChanges = false;

        moviesState.forEach(movie => {
            if (movie.visible === false) {
                movie.visible = true;
                hasChanges = true;
            }
        });

        if (hasChanges) {
            render(true);
        }
    }

    // 8. Vincular eventos globales
    restoreBtn.addEventListener('click', restoreAllMovies);
    emptyRestoreBtn.addEventListener('click', restoreAllMovies);

    // Iniciar aplicación
    init();
});
