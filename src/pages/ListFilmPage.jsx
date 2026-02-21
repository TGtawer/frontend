import Header from "../components/Header.jsx"
import Container from "../components/Container.jsx"
import AddUserForm from "../components/AddUserForm.jsx"
import { movieService } from "../services/Movies.jsx"
import React, { useState, useEffect } from "react"

function ListFilmPage() {
    const [movies, setMovies] = useState([])

    useEffect(() => {
        loadMovies()
    }, [])
    
    useEffect(() => {
        console.log('Фильмы обновились:', movies);
    }, [movies]);

    const loadMovies = () => {
        setMovies(movieService.getAll())
    }

    const deleteMovie = (id) => {
        setMovies(movies.filter((el) => el.id !== id))
        movieService.deleteMovie(id)
    }

    const editMovie = (movie, newMovie) => {
        let allMovies = movieService.getAll()
        allMovies[movie.id - 1] = movie;
        setMovies(allMovies)
        movieService.editMovie(movie, newMovie)
        loadMovies();
    }

    return (
        <>
        <Header />
        <main><Container movies={movies} onDelete={deleteMovie} onEdit={editMovie} /></main>
        <aside><AddUserForm onMovieAdded={loadMovies}/></aside>
        </>
    )
}

export default ListFilmPage;