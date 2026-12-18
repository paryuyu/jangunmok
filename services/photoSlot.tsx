import Image from "next/image";
import { cn } from "@/utils/classnames";
import styles from "./photoSlot.module.css";

type PhotoSlotProps = {
  // 사진 주소. 비어 있으면 "사진 자리" 표시가 나온다.
  src: string;
  // 어떤 사진이 들어갈 자리인지 (예: "매점 내부"). 사진이 있으면 대체 텍스트로 쓴다.
  label: string;
  // 가로 / 세로 비율. 예: "4 / 3"
  ratio?: string;
  sizes: string;
  className?: string;
};

export default function PhotoSlot({
  src,
  label,
  ratio = "1 / 1",
  sizes,
  className,
}: PhotoSlotProps) {
  return (
    <div className={cn(styles.slot, className)} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image
          className={styles.image}
          src={src}
          alt={label}
          fill
          sizes={sizes}
        />
      ) : (
        <div className={styles.placeholder} aria-hidden="true">
          <span>사진 자리</span>
          <strong>{label}</strong>
        </div>
      )}
    </div>
  );
}
