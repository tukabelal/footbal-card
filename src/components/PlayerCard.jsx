import { asset } from "@/lib/asset";
import styles from "./PlayerCard.module.css";

const STARS = asset("/stars.png");

function SkillBar({ label, value, index }) {
  return (
    <>
      <span className={`${styles.txt} ${styles[`txt${index}`]}`}>{label}</span>
      <span
        className={`${styles.bar} ${styles[`span${index}`]}`}
        style={{ "--fill": `${value}%` }}
      ></span>
    </>
  );
}

export default function PlayerCard({ player }) {
  const {
    name,
    lastName,
    image,
    flag,
    country,
    number,
    sport,
    stats,
    skills,
    tagline,
    badge,
    badgeWidth,
    badgeHeight,
    theme,
  } = player;

  return (
    <article
      className={styles.card}
      style={{
        "--card-bg": theme.background,
        "--card-panel": theme.panel,
        "--number-bg": theme.numberPanel,
        "--skill-color": theme.skillBar,
        "--card-border": theme.border,
        "--name-border": theme.nameBorder,
        "--pill-border": theme.pillBorder,
      }}
    >
      <div className={styles.circle}></div>

      <div className={styles.sport}>
        <p>{sport}</p>
      </div>

      <div>
        <img src={image} className={styles.image} alt={`${name} ${lastName}`} />
      </div>

      <div className={styles.statistics}></div>

      <div>
        <img src={STARS} className={styles.image2} alt="" />
        <span className={styles.text}>{tagline}</span>
      </div>

      <div className={styles.num}>
        <span className={styles.numValue}>{number}</span>
      </div>

      <div className={styles.features}>
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.label}
            label={skill.label}
            value={skill.value}
            index={i + 1}
          />
        ))}
      </div>

      <div className={styles.name}>
        <span className={styles.playerName}>
          {name} <span className={styles.lastName}>{lastName}</span>
        </span>
      </div>

      <div>
        <img
          src={badge}
          className={styles.badge}
          style={{ width: badgeWidth, height: badgeHeight }}
          alt={`${name} ${lastName} club badge`}
        />
        <img src={flag} className={styles.flag} alt={`${country} flag`} />
        <span className={styles.country}>{country}</span>
      </div>

      <div>
        <span className={`${styles.pill} ${styles.matches}`}>
          <span className={styles.pillLabel}>Matches</span>
          <p className={styles.numb1}>{stats.matches}</p>
        </span>
        <span className={`${styles.pill} ${styles.goals}`}>
          <span className={styles.pillLabel}>Goals</span>
          <p className={styles.numb1}>{stats.goals}</p>
        </span>
        <span className={`${styles.pill} ${styles.assists}`}>
          <span className={styles.pillLabel}>Assists</span>
          <p className={styles.numb1}>{stats.assists}</p>
        </span>
        <span className={`${styles.pill} ${styles.passes}`}>
          <span className={styles.pillLabel}>Passes</span>
          <p className={styles.numb1}>{stats.passes}</p>
        </span>
      </div>
    </article>
  );
}
