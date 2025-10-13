"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "@/components/SearchBar.module.css";

export const SearchBar = () => {
  const [search, setSearch] = useState("");
  // 동적 라우팅
  const router = useRouter();
  const handleSearch = () => {
    if (!search.trim()) {
      return;
    }
    router.push(`/search?keyword=${search}`);
    setSearch("");
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        value={search}
        onChange={(e) => handleSearchChange(e)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>검색</button>
    </div>
  );
};
