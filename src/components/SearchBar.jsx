function SearchBar({ search, setSearch }) {
  return (
    <div className="card mb-4">
      <input
        type="text"
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;