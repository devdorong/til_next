import { GoodDataType } from "@/types/types";
import styles from "@/app/good/[id]/page.module.css";
import Image from "next/image";

const mockData: GoodDataType = {
  id: 1,
  title: "피엘라벤 폴드색 No.1 백팩 (15인치 노트북 수납 가능)",
  price: 109.95,
  description:
    "일상용으로 완벽한 백팩으로, 출퇴근이나 숲속 산책에도 적합합니다. 15인치 노트북을 넣을 수 있는 패드 처리된 내부 수납공간이 있습니다.",
  category: "남성 의류",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  rating: { rate: 3.9, count: 120 },
};
interface PageProps {
  params: Promise<{ id: string }>;
}

async function page({ params }: PageProps) {
  const { id } = await params;
  const { title, image, category, description, rating } = mockData;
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
