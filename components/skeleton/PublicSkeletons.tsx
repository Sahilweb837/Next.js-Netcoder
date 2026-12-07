import s from "./skeleton.module.css";

function CourseCardsSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className={s.gridThree} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={s.cardFrame}>
          <span className={`${s.skOrange} ${s.thumbAspect}`} />
          <div className={s.cardPad}>
            <div className={s.betweenRow}>
              <span className={`${s.skOrange} ${s.lineShort}`} style={{ height: 22, width: 96 }} />
              <span className={`${s.sk} ${s.lineShort}`} style={{ width: 64 }} />
            </div>
            <span className={`${s.sk} ${s.h3}`} />
            <span className={`${s.sk} ${s.line}`} />
            <span className={`${s.sk} ${s.lineMed}`} />
            <div className={s.rowFlex} style={{ paddingTop: 6 }}>
              <span className={`${s.skOrange} ${s.btnSm}`} />
              <span className={`${s.sk} ${s.btnSm}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div
      className={s.pageStack}
      style={{ width: "min(1240px, 92%)", marginInline: "auto", paddingBottom: "3rem" }}
      role="status"
      aria-busy="true"
      aria-label="Loading Netcoder homepage"
    >
      <span className={s.srOnly}>Loading Netcoder homepage...</span>
      <span className={`${s.skOrange} ${s.controlsBar}`} style={{ minHeight: 42 }} aria-hidden="true" />

      <div className={s.heroFinderSplit} aria-hidden="true">
        <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          <span className={`${s.skOrange} ${s.badge}`} style={{ width: 290 }} />
          <span className={`${s.sk} ${s.h1}`} />
          <span className={`${s.sk} ${s.line}`} style={{ maxWidth: 540 }} />
          <div className={s.gridThree}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 74 }} />
            ))}
          </div>
          <div className={s.rowFlex}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`${i === 0 ? s.skOrange : s.sk} ${s.tabChip}`} style={{ width: 96 }} />
            ))}
          </div>
          <div className={s.rowFlex}>
            <span className={`${s.skOrange} ${s.btn}`} />
            <span className={`${s.sk} ${s.btn}`} />
          </div>
        </div>

        <div className={s.cardFrame} style={{ borderTop: "4px solid #ff5532" }}>
          <div className={s.cardPad}>
            <div className={s.betweenRow}>
              <span className={`${s.skOrange} ${s.lineShort}`} style={{ width: 112, height: 22 }} />
              <span className={`${s.sk} ${s.lineShort}`} style={{ width: 82 }} />
            </div>
            <span className={`${s.sk} ${s.h2}`} />
            <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 42 }} />
            <div className={s.gridTwo}>
              <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 42 }} />
              <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 42 }} />
            </div>
            <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 42 }} />
            <span className={`${s.skOrange} ${s.btn}`} style={{ width: "100%" }} />
          </div>
        </div>
      </div>

      <div className={s.controlsBar} aria-hidden="true">
        <div className={s.tabsRow}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`${i === 0 ? s.skOrange : s.sk} ${s.tabChip}`} />
          ))}
        </div>
      </div>

      <CourseCardsSkeletonGrid count={3} />
    </div>
  );
}

export function CoursesSkeleton() {
  return (
    <div className={s.pageStack} role="status" aria-busy="true" aria-label="Loading course catalog">
      <span className={s.srOnly}>Loading course catalog...</span>
      <span className={`${s.sk} ${s.lineShort}`} style={{ width: 140 }} aria-hidden="true" />
      <div className={s.heroSplit} aria-hidden="true">
        <div style={{ display: "grid", gap: "0.9rem" }}>
          <span className={`${s.skOrange} ${s.badge}`} style={{ width: 170 }} />
          <span className={`${s.sk} ${s.h1}`} />
          <span className={`${s.sk} ${s.line}`} />
          <div className={s.rowFlex}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={`${s.sk} ${s.tabChip}`} style={{ width: 124 }} />
            ))}
          </div>
        </div>
        <div className={s.cardFrame} style={{ background: "#f7f7f7" }}>
          <div className={s.cardPad}>
            <span className={`${s.skOrange} ${s.lineShort}`} />
            <span className={`${s.sk} ${s.h2}`} />
            <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%" }} />
            <span className={`${s.skOrange} ${s.btn}`} />
          </div>
        </div>
      </div>

      <div className={s.controlsBar} aria-hidden="true">
        <div className={s.tabsRow}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`${i === 0 ? s.skOrange : s.sk} ${s.tabChip}`} />
          ))}
        </div>
        <span className={`${s.sk} ${s.inputBox}`} />
      </div>

      <CourseCardsSkeletonGrid count={6} />
    </div>
  );
}

export function CourseLessonSkeleton() {
  return (
    <div className={s.readingWrap} role="status" aria-busy="true" aria-label="Loading course lesson">
      <span className={s.srOnly}>Loading course lesson...</span>
      <span className={`${s.skOrange} ${s.lineShort}`} aria-hidden="true" />
      <div style={{ display: "grid", gap: "0.75rem" }} aria-hidden="true">
        <span className={`${s.sk} ${s.h1}`} />
        <span className={`${s.sk} ${s.line}`} />
        <span className={`${s.sk} ${s.lineMed}`} />
      </div>
      <span className={`${s.sk} ${s.inputBox}`} style={{ width: "100%", height: 64 }} aria-hidden="true" />
      <div className={s.lessonRows} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={s.lessonRow}>
            <span className={`${s.skOrange} ${s.lineShort}`} style={{ width: 32 }} />
            <span className={`${s.sk} ${s.lineMed}`} style={{ flex: 1 }} />
            <span className={`${s.sk} ${s.lineShort}`} style={{ width: 54 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LearningSkeleton() {
  return (
    <div className={s.learningWrap} role="status" aria-busy="true" aria-label="Loading learning programs">
      <span className={s.srOnly}>Loading learning programs...</span>
      <div style={{ display: "grid", justifyItems: "center", gap: "0.9rem" }} aria-hidden="true">
        <span className={`${s.skOrange} ${s.badge}`} />
        <span className={`${s.sk} ${s.h1}`} />
        <span className={`${s.sk} ${s.line}`} style={{ maxWidth: 520 }} />
        <div className={s.rowFlex}>
          <span className={`${s.skOrange} ${s.btn}`} />
          <span className={`${s.sk} ${s.btn}`} />
        </div>
      </div>

      <div className={s.learningPanel} aria-hidden="true">
        <span className={`${s.skOrange} ${s.learningPhoto}`} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={s.cardFrame} style={{ background: "#f7f7f7" }}>
            <div className={s.cardPad}>
              <span className={`${s.sk} ${s.h3}`} />
              <span className={`${s.sk} ${s.line}`} />
              <span className={`${s.skOrange} ${s.btn}`} style={{ width: 120, height: 36 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BlogsSkeleton() {
  return (
    <div className={s.pageStack} role="status" aria-busy="true" aria-label="Loading blogs">
      <span className={s.srOnly}>Loading blogs...</span>
      <div style={{ display: "grid", gap: "0.75rem" }} aria-hidden="true">
        <span className={`${s.sk} ${s.lineShort}`} style={{ width: 120 }} />
        <span className={`${s.sk} ${s.h1}`} />
      </div>
      <div className={s.gridTwo} aria-hidden="true">
        <span className={`${s.skOrange} ${s.thumbAspect}`} style={{ minHeight: 300, borderRadius: 16 }} />
        <div className={s.cardPad} style={{ alignContent: "center" }}>
          <span className={`${s.skOrange} ${s.badge}`} style={{ width: 110 }} />
          <span className={`${s.sk} ${s.h2}`} />
          <span className={`${s.sk} ${s.line}`} />
          <span className={`${s.sk} ${s.line}`} />
          <span className={`${s.skOrange} ${s.btn}`} />
        </div>
      </div>
    </div>
  );
}

export function ServicesSkeleton() {
  return (
    <div className={s.pageStack} role="status" aria-busy="true" aria-label="Loading digital services">
      <span className={s.srOnly}>Loading digital services...</span>
      <div className={s.heroSplit} aria-hidden="true">
        <div style={{ display: "grid", gap: "0.9rem" }}>
          <span className={`${s.sk} ${s.h1}`} />
          <span className={`${s.sk} ${s.line}`} />
          <span className={`${s.sk} ${s.lineMed}`} />
          <span className={`${s.skOrange} ${s.btn}`} />
        </div>
        <span className={`${s.skOrange} ${s.thumbAspect}`} style={{ borderRadius: 12 }} />
      </div>
      <div className={s.gridTwo} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={s.cardFrame}>
            <div className={s.cardPad}>
              <span className={`${s.sk} ${s.h3}`} />
              <span className={`${s.sk} ${s.line}`} />
              <span className={`${s.sk} ${s.lineMed}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WhoWeAreSkeleton() {
  return (
    <div className={s.pageStack} role="status" aria-busy="true" aria-label="Loading about page">
      <span className={s.srOnly}>Loading about page...</span>
      <div className={s.heroSplit} aria-hidden="true">
        <div style={{ display: "grid", gap: "0.9rem" }}>
          <span className={`${s.skOrange} ${s.lineShort}`} style={{ width: 110 }} />
          <span className={`${s.sk} ${s.h1}`} />
          <span className={`${s.sk} ${s.line}`} />
          <span className={`${s.sk} ${s.lineMed}`} />
        </div>
        <span className={`${s.skOrange} ${s.thumbAspect}`} style={{ minHeight: 290, borderRadius: 16 }} />
      </div>
      <div className={s.gridTwo} aria-hidden="true">
        {[0, 1].map((i) => (
          <div key={i} className={s.cardFrame}>
            <div className={s.cardPad}>
              <span className={`${s.sk} ${s.h3}`} />
              <span className={`${s.sk} ${s.line}`} />
              <span className={`${s.skOrange} ${s.lineShort}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResourcesSkeleton() {
  return (
    <div className={s.pageStack} role="status" aria-busy="true" aria-label="Loading resource library">
      <span className={s.srOnly}>Loading resource library...</span>
      <div className={s.betweenRow} aria-hidden="true">
        <span className={`${s.sk} ${s.lineShort}`} style={{ width: 180, height: 22 }} />
        <span className={`${s.skOrange} ${s.tabChip}`} style={{ width: 120 }} />
      </div>
      <div className={s.resourcesSplit} aria-hidden="true">
        <div className={s.cardFrame} style={{ background: "#f7f7f7" }}>
          <div className={s.cardPad}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className={`${s.sk} ${s.line}`} style={{ height: 28 }} />
            ))}
          </div>
        </div>
        <div className={s.cardFrame}>
          <div className={s.cardPad}>
            <span className={`${s.skOrange} ${s.badge}`} style={{ width: 140 }} />
            <span className={`${s.sk} ${s.h2}`} />
            <span className={`${s.sk} ${s.line}`} />
            <span className={`${s.sk} ${s.line}`} />
            <span className={`${s.sk} ${s.thumbAspect}`} style={{ maxHeight: 200 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
