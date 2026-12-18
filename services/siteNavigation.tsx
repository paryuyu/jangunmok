import Link from "next/link";
import SiteNavigationLinks from "./siteNavigationLinks";
import styles from "./siteNavigation.module.css";

export default function SiteNavigation() {
  return (
    <header className={styles.header}>
      <nav className={styles.navigation} aria-label="주요 메뉴">
        <Link className={styles.brand} href="/">
          장구목 휴게실
        </Link>
        <SiteNavigationLinks />
      </nav>
    </header>
  );
}
