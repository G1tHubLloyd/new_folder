import React from 'react';
import PropTypes from 'prop-types';

export default function MovieCard({ movie }) {
    return (
        <div style={{ border: '1px solid #ddd', padding: '8px', margin: '8px' }}>
            <h3>{movie.title}</h3>
            <small>ID: {movie.id}</small>
        </div>
    );
}

MovieCard.propTypes = {
    movie: PropTypes.shape({
        id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
        title: PropTypes.string.isRequired
    }).isRequired
};
