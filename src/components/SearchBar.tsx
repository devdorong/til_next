"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "@/components/SearchBar.module.css";

export const SearchBar = () => {
  // 동적 라우팅
  const router = useRouter(); // next 의 navigation
  const [search, setSearch] = useState("");
  const searchParams = useSearchParams();

  const q = searchParams.get("keyword");
  useEffect(() => {
    setSearch(q || "");
  }, [q]);



  const handleSearch = () => {
    // 같은 검색어를 다시 검색 요청할 필요는 없다
    if (!search.trim() || q === search) {
      return;
    }
    router.push(`/search?keyword=jewelery`);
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
