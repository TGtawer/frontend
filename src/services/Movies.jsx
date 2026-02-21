let movies = [
    {
        id: 1,
        title: 'Бэтмен',
        year: 2004,
        createdAt: "Кристофер Нолан"
    },
    {
        id: 2,
        title: 'Титаник',
        year: 1999,
        createdAt: "Леонардо Ди Каприо"
    }
]

export const movieService = { //объект функций (лучше создавать так чем каждую функцию по отдельности)
    getAll() {
        return [...movies]
    },
    getById(id) {
        let movie = movies.find(elem => elem.id === Number(id))
        console.log(id)
        if (!movie) {
            throw new Error('Фильм не найден')
        }
        return {...movie}
    },
    addMovie(movieData) {
        const lastId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) : 0; //я знаю что хуйня, просто заглушка
        const newMovie = {
            id: lastId + 1,
            ...movieData
        }
        movies.push(newMovie)
        return (newMovie)
    },
    deleteMovie(id) {
        movies = movies.filter((el) => el.id !== id)
    },
    editMovie(movie, newMovie) {
        const index = movies.findIndex(m => m.id === movie.id);
        movies[index] = {
            id: movie.id,
            ...newMovie
        }
    }
}
