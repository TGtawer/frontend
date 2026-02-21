import styles from "./Movie.module.css"
import { MdDeleteOutline } from "react-icons/md";
import { FiEdit2 } from "react-icons/fi";
import { useState } from "react";
import EditForm from "./EditForm.jsx";
import { Link } from 'react-router-dom';

function Movie({ movie, onDelete, onEdit }) {
    const [editFlag, setEditFlag] = useState(false)

    return(
        <div className={styles.movie}>
            <MdDeleteOutline className={styles["delete-icon"]} onClick={() => onDelete(movie.id)} />
            <FiEdit2 className={styles['edit-icon']} onClick={() => setEditFlag(!editFlag)}/>
            <h3>{movie.title}</h3>
            <p>Год выпуска: {movie.year}</p>
            <p>Режиссер: {movie.createdAt}</p>
            <Link to={`/movie/${movie.id}`}>Подробнее</Link>
            {editFlag && <EditForm onEdit={onEdit} movie={movie} />}
        </div>
    )
}

export default Movie;