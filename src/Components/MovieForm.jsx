const MovieForm = ({ handleSubmit, newTitle, setNewTitle, newRating, setNewRating, editingId }) => {
  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-xl mb-10 flex flex-col gap-4">
      <h2 className="text-xl font-semibold">{editingId ? "Filmi Güncelle" : "Yeni Film Ekle"}</h2>
      <div className="flex gap-2">
        <input 
          className="flex-1 p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-yellow-500"
          placeholder="Film Adı" 
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <input 
          className="w-24 p-2 rounded bg-gray-700 border border-gray-600"
          type="number" step="0.1" placeholder="Puan"
          value={newRating}
          onChange={(e) => setNewRating(e.target.value)}
        />
      </div>
      <button type="submit" className={`p-2 rounded font-bold transition ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-600 hover:bg-yellow-700'}`}>
        {editingId ? "Değişiklikleri Kaydet" : "Listeye Ekle"}
      </button>
    </form>
  );
};

export default MovieForm;