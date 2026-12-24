import type { Metadata } from "next";
import InformationPage from "@/services/informationPage";
import { experiences } from "@/services/content";
import ContactActions from "@/services/contactActions";
import HostProfile from "@/services/hostProfile";
import PhotoSlot from "@/services/photoSlot";
import styles from "@/services/informationPage.module.css";

export const metadata: Metadata = {
  title: "체험 프로그램",
};

export default function ExperiencePage() {
  return (
    <InformationPage
      eyebrow="EXPERIENCE"
      title="체험 프로그램"
      introduction="개인과 단체 모두 카카오톡이나 전화로 예약하실 수 있습니다."
      action={<ContactActions />}
    >
      <HostProfile className={styles.hostProfile} />
      <div className={styles.cardGrid}>
        {experiences.map((experience) => (
          <article className={styles.card} key={experience.id}>
            <PhotoSlot
              className={styles.cardPhoto}
              src={experience.photo}
              label={experience.title}
              ratio="16 / 9"
              sizes="(max-width: 699px) 100vw, (max-width: 1100px) 50vw, 700px"
            />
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
    </InformationPage>
  );
}
