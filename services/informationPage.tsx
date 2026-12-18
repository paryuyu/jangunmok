import type { ReactNode } from "react";
import styles from "./informationPage.module.css";

type InformationPageProps = {
  eyebrow: string;
  title: string;
  introduction: string;
  action?: ReactNode;
  children?: ReactNode;
};

export default function InformationPage({
  eyebrow,
  title,
  introduction,
  action,
  children,
}: InformationPageProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.introduction}>{introduction}</p>
        </div>
        {action}
      </header>
      {children && <div className={styles.content}>{children}</div>}
    </div>
  );
}
