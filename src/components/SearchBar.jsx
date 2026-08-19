import { useEffect, useRef } from "react";

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);
  const previousSearch = useRef("");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (previousSearch.current && previousSearch.current !== value) {
      console.log("Previous search:", previousSearch.current, "→ Current:", value);
    }
    previousSearch.current = value;
  }, [value]);

  return (
    <div className="search-wrap">
      <span>⌕</span>
      <input
        ref={inputRef}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search courses..."
        aria-label="Search courses"
      />
      {value && <button onClick={() => onChange("")}>×</button>}
    </div>
  );
}