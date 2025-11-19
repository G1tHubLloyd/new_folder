import React, { useEffect, useState } from 'react';
import MovieList from './components/MovieList';

const API_BASE = process.env.REACT_APP_API_URL || 'https://lloydapi-80af0491ac6e.herokuapp.com';

export default function App() {
    const [movies, setMovies] = useState([]); // initial value is an empty array

    useEffect(() => {
        async function fetchMovies() {
            try {
                const res = await fetch(`${API_BASE}/movies`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                setMovies(data);
            } catch (err) {
                console.error('Failed to load movies:', err);
            }
        }
        fetchMovies();
    }, []);

    return (
        <div>
            <h1>myFlix</h1>
            <MovieList movies={movies} />
        </div>
    );
}
