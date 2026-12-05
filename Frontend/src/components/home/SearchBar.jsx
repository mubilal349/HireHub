import { useState } from "react";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SearchBar({ initialKeyword = "" }) {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState(initialKeyword);
  const [location, setLocation] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      {/* Keyword */}
      <div className="space-y-2">
        <label
          htmlFor="search-keyword"
          className="text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          What are you looking for?
        </label>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/70">
          <Search size={20} className="shrink-0 text-slate-400" />

          <input
            id="search-keyword"
            type="text"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Job title, skills or keywords"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <label
          htmlFor="search-location"
          className="text-sm font-semibold text-slate-700 dark:text-slate-300"
        >
          Where?
        </label>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/70">
          <MapPin size={20} className="shrink-0 text-slate-400" />

          <input
            id="search-location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="City or remote"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
      >
        Search Opportunities
        <ArrowRight size={18} />
      </button>
    </form>
  );
}

export default SearchBar;
