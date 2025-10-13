import Link from "next/link";

function Notfound() {
  return (
    <div>
      <h1>잘못된 경로 입니다.</h1>
      <Link href={"/"}>홈으로 돌아가기</Link>
    </div>
  );
}

export default Notfound;
