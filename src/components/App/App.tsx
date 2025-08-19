import {useState,useEffect } from "react";
import fetchMovies from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import toast, { Toaster } from 'react-hot-toast';
import type { Movie } from "../../types/movie";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import css from "./App.module.css"




export default function App() {
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
    const [query, setQuery] = useState<string>("");
    const [page, setPage] = useState(1);


    const { data, isLoading, isError, isSuccess} = useQuery({
        queryKey: ['Movie', query, page],
        queryFn: () => fetchMovies({query, page}),  
        enabled: query !== "",
        placeholderData: keepPreviousData,
  });

    function onSubmit(query: string): void {
        setQuery(query)
        setPage(1)
    }

    function onSelect(movie: Movie): void{
        setSelectedMovie(movie);
    }
    function onClose(): void{
        setSelectedMovie(null)
    }
    
    const movies = (data && data.results) ? data.results : [];
    const totalPages = (data && data.total_pages) ? data.total_pages : 1;


    useEffect(() => {
  if (data && data.results.length === 0) {
    toast('No movies found for your request.');
  }
}, [data]);

    return <>
    <Toaster />
    <SearchBar onSubmit={onSubmit} />
    {isLoading && <Loader />}
    {isSuccess && totalPages > 1 && (<ReactPaginate
        pageCount={totalPages}
        pageRangeDisplayed={5}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) => setPage(selected + 1)}
        forcePage={page - 1}
        containerClassName={css.pagination}
        activeClassName={css.active}
        nextLabel="→"
        previousLabel="←"
/>)}
    {!isLoading && <MovieGrid movies={movies} onSelect={onSelect} />}
    {isError && <ErrorMessage />}
    {selectedMovie && <MovieModal movie={selectedMovie} onClose={onClose}/>}
    </>
}