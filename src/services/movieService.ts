import axios from 'axios';
const TMDBKey = import.meta.env.VITE_TMDB_TOKEN;
import type { Movie } from '../types/movie';

interface FilmsResponse{ 
  results: Movie[],
  total_pages: number,
}
interface Options{
  params: { query: string, page:number}
  headers:{Authorization:string}
}
interface moviesParams{
  query: string,
  page:number
}


export default async function fetchMovies({query, page}:moviesParams): Promise<FilmsResponse> {


  const options:Options = {
    params: {
      query: query,
      page:page
    },
  headers: {
    Authorization: `Bearer ${TMDBKey}`,
  }
}
  const filmData = await axios.get<FilmsResponse>(`https://api.themoviedb.org/3/search/movie`, options)
    return filmData.data  
}
