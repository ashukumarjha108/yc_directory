"use client";

import Link from "next/link";
import { X } from "lucide-react";
import "@/app/globals.css"; // Ensure you have a global CSS file for styles

const SearchFormReset = () => {
  const reset = () => {
    const form = document.querySelector(".search-form") as HTMLFormElement;
    if (form) form.reset();
  };

  return (
    <Link
      href="/"
      onClick={reset}
      className="search-btn reset-btn"
    >
      <X className="search-icon" />
    </Link>
  );
};

export default SearchFormReset;
