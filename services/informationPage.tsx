import type { ReactNode } from "react";
import SiteNavigation from "./siteNavigation";
import styles from "./informationPage.module.css";

type InformationPageProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  children: ReactNode;
};

export default function InformationPage({
  eyebrow,
  title,
  introduction,
  children,
}: InformationPageProps) {
  return (
    <main className={styles.page}>
      <SiteNavigation />
      <header className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.introduction}>{introduction}</p>
      </header>
      <div className={styles.content}>{children}</div>
    </main>
  );
}
