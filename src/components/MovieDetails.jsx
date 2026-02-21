import styles from "./MovieDetails.module.css"
import ImgDetails from "./ImgDetail";
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { movieService } from "../services/Movies.jsx"

function MovieDetails() {

    const { id } = useParams();
    const movie = movieService.getById(id)

    return(
        <>
            <div className={styles.details}>
                <ImgDetails />
                <div className={styles.description}>
                    <h2>{movie.title}</h2>
                    <h4>О фильме</h4>
                    <p>Год производства: {movie.year}</p>
                    <p>Режиссер: {movie.createdAt}</p>
                    <Link to="/">Назад к списку фильмов</Link>
                </div>
            </div>
        </>
    )
}

export default MovieDetails;