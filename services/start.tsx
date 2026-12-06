import Link from "next/link";
import Image from "next/image";
import styles from "./start.module.css";
import { experiences, products } from "./content";
import SiteNavigation from "./siteNavigation";

export default function StartSection() {
  const photoArray = [
    {
      id: 1,
      title: "휴게 공간",
      alt: "숲속에 자리한 작은 휴게 공간",
      src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "실내 공간",
      alt: "따뜻한 분위기의 실내 공간",
      src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "자연 풍경",
      alt: "산과 호수가 어우러진 자연 풍경",
      src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "숲길 산책",
      alt: "나무가 우거진 숲길",
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    },
     {
      id: 5,
       title: "산과 호수",
       alt: "산과 호수가 어우러진 풍경",
       src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
     },
     {
      id: 6,
       title: "숲 풍경",
       alt: "햇살이 비치는 숲 풍경",
       src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <>
      <div className={styles.container}>
        <SiteNavigation />
        <div className={styles.titleSection}>
          <div className={styles.titleSectionContent}>
            <h1 className={styles.title}>장구목 휴게실 겸 체험장</h1>
            <button
              className={styles.reservationButton}
              type="button"
              disabled
              aria-label="예약 바로가기 (외부 링크 연결 전)"
            >
              예약 바로가기
              <svg
                aria-hidden="true"
                className={styles.externalLinkIcon}
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M5 11 11 5M5.5 5H11v5.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>
        </div>
        <section className={styles.photoGrid} aria-label="대표 이미지">
          {photoArray.map((photo) => (
            <article className={styles.photoCard} key={photo.id}>
              <span className={styles.photoNumber} aria-hidden="true">
                {String(photo.id).padStart(2, "0")}
              </span>
              <Image
                className={styles.thumbnail}
                src={photo.src}
                alt={photo.alt}
                width={480}
                height={480}
                sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 220px"
              />
            </article>
          ))}
        </section>
        <div className={styles.descriptionRow}>
          <section className={styles.descriptionSection}>
            안녕하세요. 저희 장구목 휴게실은 휴게실과 매점, 체험장으로 이용하실 수 있는 공간입니다.
            <br />
            체험은 예약이 가능하며, 개인 및 단체 모두 이용이 가능합니다.
            <br />
            좌석은 약 40석 이상이 구비되어 있으며, 주차 공간도 구비되어 있습니다.
          </section>
        </div>
      </div>

      <section className={styles.infoSection} aria-labelledby="products-heading">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>SHOP</p>
          <h2 className={styles.sectionTitle} id="products-heading">
            매점 상품
          </h2>
          <p className={styles.sectionIntro}>
            장구목 휴게실 매점에서 만나보실 수 있는 상품입니다.
          </p>
          <Link className={styles.sectionMoreLink} href="/shop">
            상품 자세히 보기 <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <article className={styles.infoCard} key={product.id}>
              <span className={styles.infoNumber}>
                {String(product.id).padStart(2, "0")}
              </span>
              <h3 className={styles.infoTitle}>{product.title}</h3>
              <p className={styles.infoDescription}>{product.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.infoSection} aria-labelledby="experiences-heading">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>EXPERIENCE</p>
          <h2 className={styles.sectionTitle} id="experiences-heading">
            체험 프로그램
          </h2>
          <p className={styles.sectionIntro}>
            직접 만들고 맛보는 체험 프로그램을 소개합니다.
          </p>
          <Link className={styles.sectionMoreLink} href="/experience">
            체험 자세히 보기 <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <div className={styles.experienceGrid}>
          {experiences.map((experience) => (
            <article className={styles.infoCard} key={experience.id}>
              <span className={styles.infoNumber}>
                {String(experience.id).padStart(2, "0")}
              </span>
              <h3 className={styles.infoTitle}>{experience.title}</h3>
              <p className={styles.infoDescription}>{experience.description}</p>
              <ul className={styles.activityList}>
                {experience.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.infoSection}
        id="directions"
        aria-labelledby="directions-heading"
      >
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>VISIT</p>
          <h2 className={styles.sectionTitle} id="directions-heading">
            오시는 길
          </h2>
          <p className={styles.sectionIntro}>
            방문에 필요한 위치와 주차 정보를 안내합니다.
          </p>
        </header>
        <div className={styles.experienceGrid}>
          <article className={styles.infoCard}>
            <h3 className={styles.infoTitle}>주소와 지도</h3>
            <p className={styles.infoDescription}>
              정확한 주소와 지도 바로가기를 준비 중입니다.
            </p>
          </article>
          <article className={styles.infoCard}>
            <h3 className={styles.infoTitle}>주차 안내</h3>
            <p className={styles.infoDescription}>
              방문객이 이용할 수 있는 주차 공간이 마련되어 있습니다.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
