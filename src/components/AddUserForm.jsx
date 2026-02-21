import styles from './AddUserForm.module.css'
import React, { useState, useEffect} from "react";
import { movieService } from "../services/Movies";

function AddUserForm({ onMovieAdded }) {
    const [movies, setMovies] = useState(movieService.getAll())
    const [newMovie, setNewMovie] = useState({
        title: "",
        year: '',
        createdAt: ""
    })

    const addMovie = () => {
        const added = movieService.addMovie(newMovie)
        setMovies([...movies, added])

        onMovieAdded()

        setNewMovie({
            title: '',
            year: '',
            createdAt: ''
        })
    }

    const handleChange = (elem) => {
        const {name, value} = elem.target
        setNewMovie(prev => ({
            ...prev,
            [name]: value
        }))
    }

    return(
        <form className={styles.form}>
            <input value={newMovie.title} name="title" onChange={handleChange} placeholder="Название фильма" />
            <input value={newMovie.year} name='year' onChange={handleChange} placeholder="Год выпуска" />
            <input value={newMovie.createdAt} name='createdAt' onChange={handleChange} placeholder="Режиссер" />
            <button type='button' onClick={addMovie}>Добавить фильм</button>
        </form>
    )
}

export default AddUserForm;