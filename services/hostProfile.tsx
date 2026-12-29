import { cn } from "@/utils/classnames";
import { host } from "./content";
import PhotoSlot from "./photoSlot";
import styles from "./hostProfile.module.css";

export default function HostProfile({ className }: { className?: string }) {
  if (!host.name) return null;

  return (
    <section
      className={cn(styles.profile, className)}
      aria-labelledby="host-heading"
    >
      <PhotoSlot
        className={styles.photo}
        src={host.photo}
        label={`${host.label} ${host.name}`}
        ratio="4 / 5"
        sizes="(max-width: 699px) 320px, (max-width: 1100px) 220px, 320px"
      />
      <div className={styles.body}>
        <p className={styles.label}>{host.label}</p>
        <h2 className={styles.name} id="host-heading">
          {host.name}
        </h2>
        {host.role && <p className={styles.role}>{host.role}</p>}
        {host.introduction && (
          <p className={styles.introduction}>{host.introduction}</p>
        )}
        {host.career.length > 0 && (
          <ul className={styles.career}>
            {host.career.map((item) => (
              <li key={`${item.year}-${item.text}`}>
                {item.year && (
                  <span className={styles.year}>
                    {item.endYear
                      ? `${item.year} ~ ${item.endYear}`
                      : item.year}
                  </span>
                )}
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
