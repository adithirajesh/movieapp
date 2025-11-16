import MovieCard from '../components/MovieCard.jsx';
import {useState, useEffect} from 'react';
import '../css/Home.css';
import {searchMovies, getPopularMovies} from '../services/api.js';
function Home(){
        const[searchQuery, setSearchQuery]= useState('');
        const [movies, setMovies]   = useState([]);
        const [error, setError]     = useState(null);
        const [loading, setLoading] = useState(true);

        useEffect(() =>{
            const loadPopularMovies = async () => {
                try{
                    const popularmovies = await getPopularMovies();
                    setMovies(popularmovies);
                } catch(err){
                    setError('Failed to fetch popular movies.');
                    console.log(err);
                }
                finally{
                    setLoading(false);
                }
            }
            loadPopularMovies();
        },[]);

    
    const handleSearch = async(e) =>{
        e.preventDefault();
        console.log(`Searching for: ${searchQuery}`);
        if (!searchQuery.trim())return

        if (loading) return
        setLoading(true)
        try{
            const search_results = await searchMovies(searchQuery);
            setMovies(search_results);
            setError(null);
        } catch(err){
            setError('Failed to fetch search results.');
            console.log(err);
        } finally{
            setLoading (false);
        }
    }

    return <div className='home'>
        <form onSubmit={handleSearch} className='search-form'>
            <input 
            type='text' 
            placeholder='Search for movies...' 
            value = {searchQuery}
            onChange = {(e) => setSearchQuery(e.target.value)}
            className='search-input' 
            />
            <button type='submit' className='search-button'>Search</button>
        </form>
        {error && <div className='error-message'>{error}</div>}
        {loading ? (
            <div className='loading'>Loading movies...</div>
        ) : (
            <div className='error'>{error}</div>
        )
        }
        <div className='movie-grid'>
            {movies.map(
                (movie) => 
                (<MovieCard movie={movie} key={movie.id}/>
            ))}
        </div>
    </div>


}

export default Home;