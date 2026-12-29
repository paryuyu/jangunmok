import Link from "next/link";
import { cn } from "@/utils/classnames";
import styles from "./start.module.css";
import {
  business,
  experiences,
  mapLinks,
  photos,
  products,
  tmapLink,
} from "./content";
import ContactActions from "./contactActions";
import CopyAddressButton from "./copyAddressButton";
import HostProfile from "./hostProfile";
import PhotoSlot from "./photoSlot";

const visitDetails = [
  { label: "영업시간", value: business.hours },
  { label: "휴무일", value: business.closedDays },
  { label: "좌석", value: business.seats },
  { label: "주차", value: business.parking },
  { label: "푸드카", value: business.foodTruck },
  { label: "상품권", value: business.voucher },
  { label: "문의", value: business.phone },
].filter((detail) => detail.value);

export default function StartSection() {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.titleSection}>
          <div className={styles.titleSectionContent}>
            <h1 className={styles.title}>장구목 휴게실 겸 체험장</h1>
            <ContactActions />
          </div>
        </div>
        <section className={styles.photoGrid} aria-label="대표 이미지">
          {photos.map((photo) => (
            <article className={styles.photoCard} key={photo.id}>
              <span className={styles.photoNumber} aria-hidden="true">
                {String(photo.id).padStart(2, "0")}
              </span>
              <PhotoSlot
                className={styles.thumbnail}
                src={photo.src}
                label={photo.label}
                sizes="(max-width: 699px) 50vw, (max-width: 1100px) 33vw, 220px"
              />
            </article>
          ))}
        </section>
        <div className={styles.descriptionRow}>
          <section className={styles.descriptionSection}>
            안녕하세요. 저희 장구목 휴게실은 휴게실과 매점, 체험장으로 이용하실
            수 있는 공간입니다.
            <br />
            체험은 예약이 가능하며, 개인 및 단체 모두 이용이 가능합니다.
            <br />
            {business.foodTruck && (
              <>
                푸드카에서는 묵 요리와 음료를 판매합니다.
                <br />
              </>
            )}
            좌석은 약 40석 이상이 구비되어 있으며, 주차 공간도 구비되어
            있습니다.
          </section>
        </div>
      </div>

      <section
        className={styles.infoSection}
        aria-labelledby="products-heading"
      >
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>SHOP</p>
          <h2 className={styles.sectionTitle} id="products-heading">
            매점 상품
          </h2>
          <p className={styles.sectionIntro}>
            장구목 휴게실 매점에서 만나보실 수 있는 상품입니다.
          </p>
          {business.voucher && (
            <p className={styles.price}>{business.voucher}</p>
          )}
          <Link className={styles.sectionMoreLink} href="/shop">
            상품 자세히 보기 <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <article className={styles.infoCard} key={product.id}>
              <PhotoSlot
                className={styles.cardPhoto}
                src={product.photo}
                label={product.title}
                ratio="4 / 3"
                sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 340px"
              />
              <span className={styles.infoNumber}>
                {String(product.id).padStart(2, "0")}
              </span>
              <h3 className={styles.infoTitle}>{product.title}</h3>
              <p className={styles.infoDescription}>{product.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={styles.infoSection}
        aria-labelledby="experiences-heading"
      >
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
              <PhotoSlot
                className={styles.cardPhoto}
                src={experience.photo}
                label={experience.title}
                ratio="16 / 9"
                sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 700px"
              />
              <span className={styles.infoNumber}>
                {String(experience.id).padStart(2, "0")}
              </span>
              <h3 className={styles.infoTitle}>{experience.title}</h3>
              <p className={styles.infoDescription}>{experience.description}</p>
              {experience.price && (
                <p className={styles.price}>1인 체험비 {experience.price}</p>
              )}
              {experience.duration && (
                <p className={styles.duration}>
                  소요 시간 {experience.duration}
                </p>
              )}
              <ul className={styles.activityList}>
                {experience.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <HostProfile className={styles.hostProfile} />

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
            방문에 필요한 위치와 이용 정보를 안내합니다.
          </p>
        </header>
        <div className={styles.experienceGrid}>
          <article className={styles.infoCard}>
            <h3 className={styles.infoTitle}>주소와 지도</h3>
            <div className={styles.addressRow}>
              <p className={styles.infoDescription}>{business.address}</p>
              <CopyAddressButton address={business.address} />
            </div>
            <iframe
              className={styles.map}
              src="/kakao-map.html"
              title="장구목 휴게실 카카오맵 약도"
              loading="lazy"
            />
            <div className={styles.mapLinks}>
              <a
                className={cn(styles.sectionMoreLink, styles.tmapLink)}
                href={tmapLink.href}
              >
                {tmapLink.label} <span aria-hidden="true">↗</span>
              </a>
              {mapLinks.map((link) => (
                <a
                  className={styles.sectionMoreLink}
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </article>
          <article className={styles.infoCard}>
            <h3 className={styles.infoTitle}>이용 안내</h3>
            <dl className={styles.visitDetails}>
              {visitDetails.map(({ label, value }) => (
                <div className={styles.visitDetail} key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {label === "푸드카" && (
                      <PhotoSlot
                        className={styles.foodTruckPhoto}
                        src={business.foodTruckPhoto}
                        label="푸드카"
                        ratio="16 / 9"
                        sizes="(max-width: 699px) 70vw, (max-width: 1100px) 40vw, 500px"
                      />
                    )}
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <PhotoSlot
              className={styles.entrancePhoto}
              src={business.entrancePhoto}
              label="입구·주차장"
              ratio="16 / 9"
              sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 700px"
            />
          </article>
        </div>
      </section>
    </>
  );
}
