import Link from "next/link";
import styles from "./siteNavigation.module.css";

const navigationItems = [
  { href: "/shop", label: "매점 상품" },
  { href: "/experience", label: "체험 프로그램" },
  { href: "/#directions", label: "오시는 길" },
];

export default function SiteNavigation() {
  return (
    <nav className={styles.navigation} aria-label="주요 메뉴">
      <Link className={styles.brand} href="/">
        장구목 휴게실
      </Link>
      <div className={styles.links}>
        {navigationItems.map((item) => (
          <Link className={styles.link} href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
