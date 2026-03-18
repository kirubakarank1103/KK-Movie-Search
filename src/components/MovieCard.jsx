export default function MovieCard({ movie, onClick }) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="card" onClick={onClick}>
      {hasPoster ? (
        <img className="card-poster" src={movie.Poster} alt={movie.Title} loading="lazy" />
      ) : (
        <div className="card-poster-placeholder">🎬</div>
      )}
      <div className="card-body">
        <p className="card-title">{movie.Title}</p>
        <p className="card-year">{movie.Year}</p>
        <span className="card-type">{movie.Type}</span>
      </div>
    </div>
  );
}