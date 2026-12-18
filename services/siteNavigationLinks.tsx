"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./siteNavigation.module.css";

const navigationItems = [
  { href: "/shop", label: "매점 상품" },
  { href: "/experience", label: "체험 프로그램" },
  { href: "/#directions", label: "오시는 길" },
];

export default function SiteNavigationLinks() {
  const pathname = usePathname();

  return (
    <div className={styles.links}>
      {navigationItems.map((item) => (
        <Link
          className={styles.link}
          href={item.href}
          key={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
