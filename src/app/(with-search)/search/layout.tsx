import React from "react";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      검색 레이아웃
      {children}
    </div>
  );
}

export default layout;
