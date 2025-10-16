# SEO 적용하기

- 메타데이터 설정을 통해 진행함.

## 1. /src/app/layout.tsx 에 설정 : 정적 SEO

```tsx
// SEO 설정
export const metadata: Metadata = {
  title: "내가 만드는 쇼핑몰",
  description: "쇼핑몰 만드는 것에 대한 소개글 입니다.",
};
```

## 2. /src/app/(with-search)/layout.tsx 에 적용 : 정적 SEO

```tsx
// SEO 적용
export const metadata: Metadata = {
  title: "상품 홍보 페이지",
  description: "상품 홍보 페이지입니다.",
  openGraph: {
    title: "상품 홍보 페이지",
    description: "상품 홍보 페이지입니다.",
    images: [{ url: "/thumbnail.png" }],
  },
};
```

## 3. `/src/app/(with-search)/search/page.tsx` : 동적 SEO

```tsx
import styles from "@/app/(with-search)/search/page.module.css";
import GoodItem from "@/components/GoodItem";
import { GoodDataType } from "@/types/types";
import { delay } from "@/util/delay";
import { Suspense } from "react";

// 실제로는 외부 컴포넌트로 추출하기를 권장 : components 폴더 /SearchResult.tsx
// 리액트 suspense 로 세밀하게 로딩 처리하기
interface SearchResultProps {
  keyword: string;
}
async function SearchResult({ keyword }: SearchResultProps) {
  // 일부러 시간을 지연시킴
  await delay(1500);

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

export const generateMetadata = async ({
  searchParams,
}: {
  searchParams: Promise<{ keyword: string }>;
}) => {
  const { keyword } = await searchParams;
  return {
    title: `상품 ${keyword} 검색 페이지`,
    description: `상품 ${keyword} 검색 페이지입니다.`,
    openGraph: {
      title: `상품 ${keyword} 검색 페이지`,
      description: `상품 ${keyword} 검색 페이지입니다.`,
      images: [{ url: "/thumbnail.png" }],
    },
  };
};

interface PageProps {
  searchParams: Promise<{ keyword: string }>;
}
async function Page({ searchParams }: PageProps) {
  const { keyword } = await searchParams;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResult keyword={keyword} />;
    </Suspense>
  );
}

export default Page;
```

## 4. `/src/app/goo/[id]/page.tsx` : 동적 SEO

```tsx
import { createReviewAction } from "@/actions/create-review-action";
import styles from "@/app/good/[id]/page.module.css";
import CateList from "@/components/CateList";
import ReviewForm from "@/components/ReviewForm";
import { GoodDataType } from "@/types/types";
import Image from "next/image";

// 제품 상세 정보 출력 컴포넌트 :  components 에 별도로 추출하길 권장
interface GoodDetailProps {
  id: string;
}
async function GoodDetail({ id }: GoodDetailProps) {
  // fetch 를 이용한 자료 출력
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`,
    { next: { tags: [`good-${id}`] } }
  );

  const good: GoodDataType = await response.json();
  const { title, image, category, description, rating } = good;

  return (
    <div className={styles.container}>
      <div className={styles.title}>{title}</div>
      <div
        className={styles.image}
        style={{ backgroundImage: `url(${image})` }}
      >
        <Image src={image} alt={title} width={245} height={350} />
      </div>
      <div className={styles.category}>{category}</div>
      <div className={styles.rating}>
        Rating: {rating.rate} | {rating.count}
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}

// SEO
export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`
    );
    const good: GoodDataType = await res.json();
    const { title, description, image } = good;
    return {
      title: `상품 ${title} 상세 페이지`,
      description: `상품 설명 - ${description}`,
      openGraph: {
        title: `상품 ${title} 상세 페이지`,
        description: `상품 설명 - ${description}`,
        images: [{ url: image }],
      },
    };
  } catch (error) {
    console.log(error);
  }
};

interface PageProps {
  params: Promise<{ id: string }>;
}

async function Page({ params }: PageProps) {
  const { id } = await params;

  return (
    <div className={styles.container}>
      <GoodDetail id={id} />
      <ReviewForm />
      <CateList id={id} />
    </div>
  );
}

export default Page;
```
