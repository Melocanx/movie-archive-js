import { useState, useEffect } from 'react';
import MovieForm from '../Components/MovieForm';
import MovieCard from '../Components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem('turan_movies');
    if (saved !== null) {
      try {
        return JSON.parse(saved);
      } catch {
        // 'e' harfini sildik, böylece hata uyarısı gidecek
        return [];
      }
    }
    return [
      { id: 1, title: "Inception", rating: "8.8" },
      { id: 2, title: "Interstellar", rating: "8.6" }
    ];
  });

  const [newTitle, setNewTitle] = useState("");
  const [newRating, setNewRating] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('turan_movies', JSON.stringify(movies));
  }, [movies]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTitle || !newRating) return;
    
    if (editingId) {
      setMovies(movies.map(m => m.id === editingId ? { ...m, title: newTitle, rating: newRating } : m));
      setEditingId(null);
    } else {
      setMovies([...movies, { id: Date.now(), title: newTitle, rating: newRating }]);
    }
    setNewTitle(""); 
    setNewRating("");
  };

  const resetArchive = () => {
    localStorage.removeItem('turan_movies');
    window.location.reload();
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Sitede bu v3 yazısını görmen ÇOK ÖNEMLİ */}
      <h1 className="text-4xl font-bold text-center mb-4 text-yellow-500">🎬 Turan Archive v3</h1>
      
      <div className="flex justify-end mb-4">
        <button 
          onClick={resetArchive} 
          className="text-xs bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded transition"
        >
          🔄 Arşivi Sıfırla
        </button>
      </div>

      <MovieForm 
        handleSubmit={handleSubmit} newTitle={newTitle} setNewTitle={setNewTitle}
        newRating={newRating} setNewRating={setNewRating} editingId={editingId}
      />
      
      <div className="grid gap-4 mt-6">
        {movies.map(movie => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            startEdit={(m) => {
              setEditingId(m.id); 
              setNewTitle(m.title); 
              setNewRating(m.rating);
            }} 
            deleteMovie={(id) => setMovies(movies.filter(m => m.id !== id))} 
          />
        ))}
      </div>
    </div>
  );
};

export default Home;