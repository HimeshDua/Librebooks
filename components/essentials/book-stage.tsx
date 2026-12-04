import styles from './book-stage.module.css';

function BindingFrame() {
  return (
    <>
      <path d="M24 19h192q2 11 13 13v256q-11 2-13 13H24q-2-11-13-13V32q11-2 13-13Z" />
      <path d="M30 26h180q3 10 12 13v242q-9 3-12 13H30q-3-10-12-13V39q9-3 12-13Z" opacity=".48" />
      <path d="m215 30 3 5 5 3-5 3-3 5-3-5-5-3 5-3Zm-190 0 3 5 5 3-5 3-3 5-3-5-5-3 5-3Zm190 244 3 5 5 3-5 3-3 5-3-5-5-3 5-3Zm-190 0 3 5 5 3-5 3-3 5-3-5-5-3 5-3Z" fill="currentColor" stroke="none" />
    </>
  );
}

function RoseStem() {
  return (
    <>
      <path d="M119 94C101 89 84 84 70 71S47 54 35 59c-11 5-8 16 1 17 5 1 8-3 6-7" />
      <path d="M95 85C76 88 64 87 52 82m22-8C64 72 56 65 52 54m36 27C78 73 76 65 77 56m23 31c-1-8-1-16 4-25" />
      <path d="M53 82c-8 1-13-1-17-5 7-2 12 0 17 5Zm15 4c-6 5-12 5-18 3 5-5 11-6 18-3Zm9-20c-6-4-9-10-7-16 6 3 9 9 7 16Zm2 0c0-7 4-12 10-14 0 6-4 11-10 14Zm22 12c1-7 6-10 12-11-2 6-6 10-12 11ZM55 63c2-7 7-9 14-9-3 6-8 9-14 9Z" fill="currentColor" strokeWidth=".45" opacity=".76" />
      <path d="M51 55c-8-2-12-6-13-12 5 2 9 5 11 9-2-5-1-10 2-13 3 5 3 9 1 14 3-5 7-6 11-6-3 6-7 8-12 8Z" />
      <path d="M103 63c-5-4-6-10-4-15 3 4 4 8 4 12 1-6 5-10 9-11-1 6-4 11-9 14Z" />
    </>
  );
}

function GardenSprig() {
  return (
    <>
      <path d="M120 247c-14-2-26-9-36-20-8-8-17-11-29-10-7 0-16 4-18 10-2 5 3 10 9 7 4-2 4-7 0-8m42 5c-7-12-7-24-5-35m-3 27c-5-9-13-14-22-15m41 31c-4-9-5-17-3-24m-5 19c-7 3-16 4-23 1m34 5c-7 5-13 8-21 7" />
      <path d="M67 235c-6-7-12-7-19-7 4 5 10 8 19 7Zm15 12c-7-4-14-4-20 0 7 4 14 4 20 0Zm-1-31c-7-6-8-12-6-19 4 4 7 10 6 19Zm2-4c4-7 9-10 15-10-2 6-8 10-15 10Zm-12 3c-7 1-13-2-17-7 7-2 13 1 17 7Zm24 12c-3-7-1-13 4-17 2 7 0 12-4 17Zm11 16c-3-6-2-10 2-15 3 5 2 11-2 15Z" fill="currentColor" strokeWidth=".45" opacity=".72" />
      <path d="M83 198c-8-1-11-6-10-11 4 0 7 3 9 7-2-6-1-10 2-13 4 4 4 9 1 14 4-3 8-4 11-3-2 4-7 7-13 6Z" transform="translate(0 7)" />
    </>
  );
}

function FoilCover() {
  return (
    <svg
      className={styles.foilCover}
      viewBox="0 0 240 320"
      fill="none"
      stroke="currentColor"
      strokeWidth=".9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <BindingFrame />
      <RoseStem />
      <g transform="translate(240 0) scale(-1 1)">
        <RoseStem />
      </g>
      <path d="M120 85c-1-16-9-25-12-33-4-9 1-16 8-15 2 1 4 4 4 7 0-3 2-6 4-7 7-1 12 6 8 15-3 8-11 17-12 33Z" />
      <path d="M120 81c0-13-4-21-5-28-1-4 2-7 5-5 3-2 6 1 5 5-1 7-5 15-5 28Zm-73 18h58m30 0h58m-83 0 10-3 10 3-10 3-10-3Z" opacity=".68" />
      <g transform="translate(0 4)">
        <GardenSprig />
        <g transform="translate(240 0) scale(-1 1)">
          <GardenSprig />
        </g>
      </g>
      <path d="m120 221 2 4 4 2-4 2-2 4-2-4-4-2 4-2Zm-6 26c2 7 10 7 12 0m-18 39h24m-86-27h36m76 0h36" />
      <path d="M18 104c14 11 14 25 3 34 8 8 8 18-3 28m204-62c-14 11-14 25-3 34-8 8-8 18 3 28M18 173c8 8 9 16 0 22m204-22c-8 8-9 16 0 22" opacity=".44" />
    </svg>
  );
}

export default function BookStage() {
  return (
    <div
      className={styles.stage}
      role="img"
      aria-label="A stack of three hardcovers, with Jane Austen’s Pride and Prejudice in gold on the plum cover"
    >
      <div className={styles.castShadow} />
      <div className={`${styles.book} ${styles.terracotta}`}>
        <div className={styles.backBoard} />
        <div className={styles.pages} />
        <div className={`${styles.cover} ${styles.simpleBinding}`} />
      </div>
      <div className={`${styles.book} ${styles.evergreen}`}>
        <div className={styles.backBoard} />
        <div className={styles.pages} />
        <div className={`${styles.cover} ${styles.simpleBinding}`} />
      </div>
      <div className={`${styles.book} ${styles.plum}`}>
        <div className={styles.backBoard} />
        <div className={styles.pages} />
        <div className={styles.cover}>
          <FoilCover />
          <div className={styles.title} aria-hidden="true">
            <span>Pride</span>
            <span className={styles.conjunction}>and</span>
            <span>Prejudice</span>
          </div>
          <div className={styles.author} aria-hidden="true">
            Jane Austen
          </div>
        </div>
      </div>
    </div>
  );
}
