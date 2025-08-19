import axios from 'axios';
const TMDBKey = import.meta.env.VITE_TMDB_TOKEN;
import type { Movie } from '../types/movie';

interface FilmsResponse{ 
  results: Movie[],
}
interface Options{
  params: { query: string }
  headers:{Authorization:string}
}


export default async function fetchMovies(query: string): Promise<FilmsResponse> {


  const options:Options = {
    params: {
      query:query
    },
  headers: {
    Authorization: `Bearer ${TMDBKey}`,
  }
}
  const filmData = await axios.get<FilmsResponse>(`https://api.themoviedb.org/3/search/movie`, options)
    return filmData.data  
}
