import { GoodDataType } from "@/types/types";
import styles from "@/app/good/[id]/page.module.css";
import Image from "next/image";

interface PageProps {
  params: Promise<{ id: string }>;
}
async function page({ params }: PageProps) {
  const { id } = await params;

  // fetch 를 이용한 자료 출력
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`,
    { cache: "force-cache" }
  );
  const good: GoodDataType = await response.json();

  const { title, image, category, description, rating } = good;
  return (
    <div className={styles.container}>
      <div className={styles.title}>{title}</div>
      <div
        className={styles.image}
        // style={{ backgroundImage: `url(${image})` }} // 옵션..
      >
        <Image src={image} alt={title} width={245} height={350} />
      </div>
      <div className={styles.category}>{category}</div>
      <div className={styles.rating}>
        Rating : {rating.rate} | {rating.count}
      </div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}

export default page;
