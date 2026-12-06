import InformationPage from "@/services/informationPage";
import { experiences } from "@/services/content";
import styles from "@/services/informationPage.module.css";

export default function ExperiencePage() {
  return (
    <InformationPage
      eyebrow="EXPERIENCE"
      title="체험 프로그램"
      introduction="예약을 통해 개인과 단체 모두 체험 프로그램을 이용하실 수 있습니다."
    >
      <div className={styles.cardGrid}>
        {experiences.map((experience) => (
          <article className={styles.card} key={experience.id}>
            <span className={styles.cardNumber}>
              {String(experience.id).padStart(2, "0")}
            </span>
            <h2 className={styles.cardTitle}>{experience.title}</h2>
            <p className={styles.cardDescription}>{experience.description}</p>
            <ul className={styles.activityList}>
              {experience.activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
            <p className={styles.pending}>
              가격, 소요 시간, 참여 인원 등 상세 정보는 준비 중입니다.
            </p>
          </article>
        ))}
      </div>
      <section className={styles.notice}>
        <h2>예약 안내</h2>
        <p>
          체험은 사전 예약이 가능하며, 개인과 단체 모두 이용하실 수 있습니다.
        </p>
        <p className={styles.pending}>
          예약 연락처와 신청 방법은 확인 후 추가할 예정입니다.
        </p>
      </section>
    </InformationPage>
  );
}
