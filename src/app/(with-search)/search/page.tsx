import styles from "@/app/(with-search)/search/page.module.css";
import GoodItem from "@/components/GoodItem";
import { GoodDataType } from "@/types/types";
interface PageProps {
  searchParams: Promise<{ keyword: string }>;
}
async function Page({ searchParams }: PageProps) {
  const { keyword } = await searchParams;

  // fetch 를 활용한 검색
  // 아래의 fetch 함수는 js 내장 함수가 아니라 Next.js 의 내장함수
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/category/${keyword}`
  );
  const allGoods: GoodDataType[] = await response.json();

  return (
    <div className={styles.container}>
      <h4 className={styles.h4}>
        <strong>{keyword}</strong> : 검색 페이지
      </h4>
      <div>
        {allGoods.map((item) => (
          <GoodItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default Page;
