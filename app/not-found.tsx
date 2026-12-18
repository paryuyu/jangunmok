import type { Metadata } from "next";
import Link from "next/link";
import InformationPage from "@/services/informationPage";
import styles from "@/services/informationPage.module.css";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
};

export default function NotFound() {
  return (
    <InformationPage
      eyebrow="404"
      title="페이지를 찾을 수 없습니다"
      introduction="주소가 바뀌었거나 없는 페이지입니다."
      action={
        <Link className={styles.homeLink} href="/">
          처음으로 돌아가기
        </Link>
      }
    />
  );
}
