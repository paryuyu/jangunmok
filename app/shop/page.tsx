import type { Metadata } from "next";
import InformationPage from "@/services/informationPage";
import { business, products } from "@/services/content";
import PhotoSlot from "@/services/photoSlot";
import styles from "@/services/informationPage.module.css";

export const metadata: Metadata = {
  title: "매점 상품",
};

export default function ShopPage() {
  return (
    <InformationPage
      eyebrow="SHOP"
      title="매점 상품"
      introduction="장구목 휴게실 매점에서 만나보실 수 있는 상품입니다."
    >
      {business.voucher && <p className={styles.notice}>{business.voucher}</p>}
      <div className={styles.cardGrid}>
        {products.map((product) => (
          <article className={styles.card} key={product.id}>
            <PhotoSlot
              className={styles.cardPhoto}
              src={product.photo}
              label={product.title}
              ratio="4 / 3"
              sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 700px"
            />
            <span className={styles.cardNumber}>
              {String(product.id).padStart(2, "0")}
            </span>
            <h2 className={styles.cardTitle}>{product.title}</h2>
            <p className={styles.cardDescription}>{product.description}</p>
            <p className={styles.pending}>
              가격과 용량 등 상세 정보는 준비 중입니다.
            </p>
          </article>
        ))}
      </div>
    </InformationPage>
  );
}
