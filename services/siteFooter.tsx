import { business } from "./content";
import styles from "./siteFooter.module.css";

export default function SiteFooter() {
  const details = [
    { label: "대표", value: business.owner },
    { label: "사업자등록번호", value: business.registrationNumber },
    { label: "주소", value: business.address },
    { label: "연락처", value: business.phone, href: `tel:${business.phone}` },
    { label: "영업시간", value: business.hours },
    { label: "휴무일", value: business.closedDays },
  ].filter((detail) => detail.value);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>{business.name}</p>
        <dl className={styles.details}>
          {details.map(({ label, value, href }) => (
            <div className={styles.detail} key={label}>
              <dt>{label}</dt>
              <dd>{href ? <a href={href}>{value}</a> : value}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.copyright}>
          © 2026 {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
