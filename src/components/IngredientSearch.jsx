import { useState } from "react";
import { searchIngredients } from "../utils/api";

export default function IngredientSearch({ onAdd }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);

    if (value.length > 2) {
      const data = await searchIngredients(value);
      setResults(data.slice(0, 5));
    }
  };

  return (
    <div>
      <input
        placeholder="Search ingredient..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
      />

      {results.map((item) => (
        <div key={item.fdcId} onClick={() => onAdd(item)}>
          {item.description}
        </div>
      ))}
    </div>
  );
}