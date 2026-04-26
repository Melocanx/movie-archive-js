const MovieCard = ({ movie, startEdit, deleteMovie }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg flex justify-between items-center border-l-4 border-yellow-500 shadow-md">
      <div>
        <h3 className="text-lg font-bold">{movie.title}</h3>
        <span className="text-yellow-400 font-mono">⭐ {movie.rating}</span>
      </div>
      <div className="flex gap-2">
        <button onClick={() => startEdit(movie)} className="text-sm bg-gray-700 px-3 py-1 rounded hover:bg-gray-600">Düzenle</button>
        <button onClick={() => deleteMovie(movie.id)} className="text-sm bg-red-900 px-3 py-1 rounded hover:bg-red-700 transition">Sil</button>
      </div>
    </div>
  );
};

export default MovieCard;