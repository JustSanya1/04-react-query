import {useState } from "react";
import fetchMovies from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import toast, { Toaster } from 'react-hot-toast';
import type { Movie } from "../../types/movie";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";





export default function App() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [isLoading, setLoader] = useState<boolean>(false)
    const [error, setError] = useState<boolean>(false)
    const [selectedMovie, setSelectedMovie] =  useState<Movie | null>(null)


    async function onSubmit(query: string): Promise<void> {
        setLoader(true);
        setError(false);
        try {
        const fetchedMovies = await fetchMovies(query)
        if (fetchedMovies.results.length === 0) {
            toast('No movies found for your request.');
            setMovies([]);
            return;
        }
            setMovies(fetchedMovies.results);
        } catch {
            setError(true);
            setMovies([]);
        } finally {
            setLoader(false);
        }
    }

    function onSelect(movie: Movie): void{
        setSelectedMovie(movie);
    }
    function onClose(): void{
        setSelectedMovie(null)
    }


    return <>
    <Toaster />
    <SearchBar onSubmit={onSubmit} />
    {isLoading && <Loader />}
    {!isLoading && <MovieGrid movies={movies} onSelect={onSelect} />}
    {error && <ErrorMessage />}
    {selectedMovie && <MovieModal movie={selectedMovie} onClose={onClose}/>}
    </>
}