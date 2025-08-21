import React, { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search for:", query);
    // You can trigger API calls here
  };

  return (
    <div className="flex items-center justify-center h-20 px-5">
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-[#1e1e1e] rounded-lg px-3 py-[6px] w-full max-w-md shadow-lg border-2 border-[#2d2d2d] focus:ring-2 focus:border-[#2563eb] focus:ring-[#2563eb] focus:outline-none"
      >
        <Search className="text-gray-400 w-5 h-5 mr-2" />
        <input
          type="text"
          placeholder="Search movies, shows..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-transparent focus:outline-none text-[#e5e7eb] placeholder-[#9ca3af] w-full"
        />
      </form>
    </div>
  );
};

export default SearchBar;
