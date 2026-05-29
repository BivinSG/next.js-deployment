import styles from "./Spinner.module.css";

export default function Spinner() {
  return (
    <div className={styles["spinner-container"]}>
      <div className={styles["spinner-outer"]}>
        <div className={styles["spinner-inner"]}></div>
      </div>
    </div>
  );
}
