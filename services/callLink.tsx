import { cn } from "@/utils/classnames";
import { business } from "./content";
import styles from "./reservationLink.module.css";

export default function CallLink() {
  return (
    <a
      // 카톡 예약 버튼이 없으면 전화가 유일한 예약 방법이므로 강조한다.
      className={cn(styles.link, business.kakaoChatUrl && styles.secondary)}
      href={`tel:${business.phone}`}
    >
      {business.kakaoChatUrl ? "전화하기" : "전화로 예약하기"}
    </a>
  );
}
