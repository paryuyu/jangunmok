import CallLink from "./callLink";
import ReservationLink from "./reservationLink";
import styles from "./contactActions.module.css";

export default function ContactActions() {
  return (
    <div className={styles.actions}>
      <CallLink />
      <ReservationLink />
    </div>
  );
}
