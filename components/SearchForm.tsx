import Form from "next/form";
import SearchFormReset from "@/components/SearchFormReset";
import { Search } from "lucide-react";
import "@/app/globals.css"; // Ensure you have a global CSS file for styles

const SearchForm = ({ query }: { query?: string }) => {
  return (
    <Form action="/" scroll={false} className="search-form">
      <input
        name="query"
        defaultValue={query}
        className="search-input"
        placeholder="Search Startups"
      />

      <div className="search-actions">
        {query && <SearchFormReset />}

        <button type="submit" className="search-btn">
          <Search className="search-icon" />
        </button>
      </div>
    </Form>
  );
};

export default SearchForm;
