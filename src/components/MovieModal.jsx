export default function MovieModal({ movie, onClose }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-top">
          {hasPoster ? (
            <img className="modal-poster" src={movie.Poster} alt={movie.Title} />
          ) : (
            <div className="modal-poster-placeholder">🎬</div>
          )}

          <div className="modal-info">
            <h2 className="modal-title">{movie.Title}</h2>
            <div className="modal-meta">
              {movie.Year && <span className="meta-badge">{movie.Year}</span>}
              {movie.Rated && <span className="meta-badge">{movie.Rated}</span>}
              {movie.Runtime && <span className="meta-badge">{movie.Runtime}</span>}
              {movie.imdbRating && movie.imdbRating !== "N/A" && (
                <span className="meta-badge rating-badge">⭐ {movie.imdbRating}/10</span>
              )}
            </div>
            <p className="modal-plot">{movie.Plot}</p>
          </div>
        </div>

        <div className="modal-details">
          {movie.Genre && movie.Genre !== "N/A" && (
            <div className="detail-row">
              <span className="detail-label">Genre</span>
              <span className="detail-value">{movie.Genre}</span>
            </div>
          )}
          {movie.Director && movie.Director !== "N/A" && (
            <div className="detail-row">
              <span className="detail-label">Director</span>
              <span className="detail-value">{movie.Director}</span>
            </div>
          )}
          {movie.Actors && movie.Actors !== "N/A" && (
            <div className="detail-row">
              <span className="detail-label">Cast</span>
              <span className="detail-value">{movie.Actors}</span>
            </div>
          )}
          {movie.Language && movie.Language !== "N/A" && (
            <div className="detail-row">
              <span className="detail-label">Language</span>
              <span className="detail-value">{movie.Language}</span>
            </div>
          )}
          {movie.BoxOffice && movie.BoxOffice !== "N/A" && (
            <div className="detail-row">
              <span className="detail-label">Box Office</span>
              <span className="detail-value">{movie.BoxOffice}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}