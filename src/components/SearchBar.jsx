function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="mb-6">
      
      <h2 className="text-center text-2xl font-bold text-pink-700 mb-2">
        Search Tasks
      </h2>

      {/* Search Box */}
      <div className="relative w-full">
        
        {/* Input */}
        <input
          type="text"
          placeholder="Search your tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-5 pr-12 py-3 rounded-3xl bg-white/20 border border-white/30 text-pink-600 placeholder:text-gray-900 outline-none focus:ring-2 focus:ring-pink-400 transition duration-300"
        />

        {/* Search Icon */}
        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl pointer-events-none">
          🔍
        </span>

      </div>
    </div>
  );
}

export default SearchBar;