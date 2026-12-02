function SortDropdown({ sortBy, setSortBy }) {
  return (
    <div className="flex justify-end w-full mb-4">
      <select
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 bg-gradient-to-br from-cyan-500 to-pink-500 shadow-md outline-none"
>
        <option>Newest</option>
        <option>Oldest</option>
        <option>Due Date</option>
        <option>Priority</option>
        <option>A-Z</option>
      </select>
    </div>
  );
}

export default SortDropdown;