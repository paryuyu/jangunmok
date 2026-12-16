import styles from "./reservationLink.module.css";

const KAKAO_CHAT_URL = "https://pf.kakao.com/_sjDxkn/chat";

export default function ReservationLink() {
  return (
    <a
      className={styles.link}
      href={KAKAO_CHAT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="카톡으로 예약하기 (새 창)"
    >
      카톡으로 예약하기
      <svg
        aria-hidden="true"
        className={styles.icon}
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d="M5 11 11 5M5.5 5H11v5.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </a>
  );
}
