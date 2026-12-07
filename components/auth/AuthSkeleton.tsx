import styles from "./auth.module.css";

interface AuthSkeletonProps {
  mode: "login" | "signup";
  statusText?: string;
}

export default function AuthSkeleton({ mode, statusText }: AuthSkeletonProps) {
  const isSignup = mode === "signup";

  return (
    <div
      className={styles.authShell}
      role="status"
      aria-busy="true"
      aria-label={statusText ?? (isSignup ? "Loading account creation form" : "Loading sign in form")}
    >
      <div className={`${styles.mediaPanel} ${styles.authSkelMedia}`} aria-hidden="true" />

      <div className={styles.formColumn}>
        <div className={styles.formWrap}>
          <div className={styles.authSkelHeader} aria-hidden="true">
            <div className={`${styles.authSkelBlock} ${styles.authSkelTitle}`} />
            <div className={`${styles.authSkelBlock} ${styles.authSkelSubtitle}`} />
          </div>

          {statusText && (
            <div className={styles.infoBanner} style={{ marginBottom: "14px" }}>
              <span>{statusText}</span>
            </div>
          )}

          <div className={styles.form} aria-hidden="true">
            {isSignup && (
              <div className={styles.field}>
                <div className={`${styles.authSkelBlock} ${styles.authSkelLabel}`} />
                <div className={`${styles.authSkelBlock} ${styles.authSkelInput}`} />
              </div>
            )}

            <div className={styles.field}>
              <div className={`${styles.authSkelBlock} ${styles.authSkelLabel}`} />
              <div className={`${styles.authSkelBlock} ${styles.authSkelInput}`} />
            </div>

            {isSignup && (
              <div className={styles.field}>
                <div className={`${styles.authSkelBlock} ${styles.authSkelLabel}`} />
                <div className={`${styles.authSkelBlock} ${styles.authSkelInput}`} />
              </div>
            )}

            <div className={styles.field}>
              <div className={`${styles.authSkelBlock} ${styles.authSkelLabel}`} />
              <div className={`${styles.authSkelBlock} ${styles.authSkelInput}`} />
            </div>

            {isSignup && (
              <div className={styles.field}>
                <div className={`${styles.authSkelBlock} ${styles.authSkelLabel}`} />
                <div className={`${styles.authSkelBlock} ${styles.authSkelInput}`} />
              </div>
            )}

            <div className={`${styles.authSkelBlock} ${styles.authSkelMeta}`} />
            <div className={`${styles.authSkelAccent} ${styles.authSkelSubmit}`} />
          </div>

          <div className={styles.divider} aria-hidden="true">
            OR
          </div>

          <div className={styles.oauthGrid} aria-hidden="true">
            <div className={`${styles.authSkelBlock} ${styles.authSkelOauth}`} />
            <div className={`${styles.authSkelBlock} ${styles.authSkelOauth}`} />
          </div>

          <div className={styles.authSkelFooter} aria-hidden="true">
            <div className={styles.authSkelBlock} style={{ width: "210px", height: "14px" }} />
            <div className={styles.authSkelAccent} style={{ width: "170px", height: "14px" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
