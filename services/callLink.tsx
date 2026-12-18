import { cn } from "@/utils/classnames";
import { business } from "./content";
import styles from "./reservationLink.module.css";

export default function CallLink() {
  return (
    <a
      className={cn(styles.link, styles.secondary)}
      href={`tel:${business.phone}`}
    >
      전화하기
    </a>
  );
}
