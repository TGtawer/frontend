import Movie from "./Movie.jsx"

function Container({ movies, onDelete, onEdit }) {
    return(
        <>
            {movies.map((elem) => (
                <Movie key={elem.id} movie={elem} onDelete={onDelete} onEdit={onEdit} />
            ))}
        </>
    )
}

export default Container;