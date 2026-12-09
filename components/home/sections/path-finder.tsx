import styles from "@/app/home.module.css";
import Link from "next/link";
import { ArrowForwardIcon } from "../AcademyIcons";
import { QUIZ_DOMAINS, QUIZ_FORMATS, QUIZ_TIMES } from "../home-data";
import { useState } from "react";

type Props = {
  openCallbackModal: (heading?: string, prefillProgram?: string) => void;
};

export default function PathFinderSection({ openCallbackModal }: Props) {
  const [quizStep, setQuizStep] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quizDomainIndex, setQuizDomainIndex] = useState(0);
  const [quizFormat, setQuizFormat] = useState("");
  const [quizTime, setQuizTime] = useState("");
  const quizDomain = QUIZ_DOMAINS[quizDomainIndex];

  function restartQuiz() {
    setQuizStep(0);
    setQuizComplete(false);
    setQuizDomainIndex(0);
    setQuizFormat("");
    setQuizTime("");
  }
  return (
    <section className={styles.pathFinderSection} aria-labelledby="pathfinder-heading" data-scroll-reveal>
      <div className={`${styles.container} ${styles.pathFinderLayout}`}>
        <div className={styles.pathFinderIntro}>
          <span className={styles.pathFinderEyebrow}>Path finder · 60 seconds</span>
          <h2 id="pathfinder-heading" className={styles.pathFinderTitle}>
            Find your lane.<br /><span>Then build your proof.</span>
          </h2>
          <p className={styles.pathFinderDescription}>
            Answer three quick questions and we&apos;ll point you to the Netcoder track that fits your interest, your learning style, and your pace.
          </p>
          <ol className={styles.pathFinderSteps}>
            {["What pulls you in", "How you learn best", "Time you can give"].map((item, index) => (
              <li key={item} className={index === quizStep && !quizComplete ? styles.pathFinderStepActive : undefined}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </li>
            ))}
          </ol>
          <p className={styles.pathFinderNote}>Three questions. No email. Instant result.</p>
        </div>

        <div className={styles.pathFinderCard}>
          <div className={styles.pathFinderCardTop}>
            <span>{quizComplete ? "Your best-fit track" : `Question 0${quizStep + 1} / 03`}</span>
            <div className={styles.pathFinderDots} aria-hidden="true">
              {[0, 1, 2].map((index) => (
                <span key={index} className={index <= (quizComplete ? 2 : quizStep) ? styles.pathFinderDotActive : styles.pathFinderDot} />
              ))}
            </div>
          </div>

          {quizComplete ? (
            <div className={styles.pathFinderResult} role="status">
              <span className={styles.pathFinderBadge}>Recommended for you</span>
              <h3>{quizDomain.program}</h3>
              <p>{quizDomain.resultCopy}</p>
              <div className={styles.pathFinderAnswers}>
                <span>{quizDomain.label}</span>
                <span>{quizFormat}</span>
                <span>{quizTime}</span>
              </div>
              <ul>
                {quizDomain.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
              </ul>
              <div className={styles.pathFinderActions}>
                <Link href={quizDomain.href} className={styles.pathFinderPrimary}>
                  Explore this track <ArrowForwardIcon className={styles.iconSm} />
                </Link>
                <button
                  type="button"
                  className={styles.pathFinderSecondary}
                  onClick={() => openCallbackModal("Talk to a counselor", quizDomain.program)}
                >
                  Talk to a counselor
                </button>
              </div>
              <button type="button" className={styles.pathFinderRestart} onClick={restartQuiz}>
                Start over
              </button>
            </div>
          ) : (
            <div className={styles.pathFinderQuestion} key={quizStep}>
              <h3>
                {quizStep === 0 && "Which problem would you love to solve?"}
                {quizStep === 1 && "How do you want to learn?"}
                {quizStep === 2 && "How much time can you commit each week?"}
              </h3>
              <p>
                {quizStep === 0 && "Pick the one that sounds most like you. There is no wrong answer."}
                {quizStep === 1 && "We run the same curriculum online and at our Dharamshala campus."}
                {quizStep === 2 && "Be honest. A steady pace beats a heroic first week."}
              </p>
              <div className={styles.pathFinderOptions}>
                {quizStep === 0 && QUIZ_DOMAINS.map((domain, index) => (
                  <button
                    key={domain.label}
                    type="button"
                    className={styles.pathFinderOption}
                    onClick={() => { setQuizDomainIndex(index); setQuizStep(1); }}
                  >
                    {domain.label}
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
                {quizStep === 1 && QUIZ_FORMATS.map((format) => (
                  <button
                    key={format}
                    type="button"
                    className={styles.pathFinderOption}
                    onClick={() => { setQuizFormat(format); setQuizStep(2); }}
                  >
                    {format}
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
                {quizStep === 2 && QUIZ_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={styles.pathFinderOption}
                    onClick={() => { setQuizTime(time); setQuizComplete(true); }}
                  >
                    {time}
                    <span aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
              <p className={styles.pathFinderFootnote}>
                Your answers stay in this browser. Nothing is submitted until you ask for a callback.
              </p>
              {quizStep > 0 && (
                <button type="button" className={styles.pathFinderBack} onClick={() => setQuizStep(quizStep - 1)}>
                  <span aria-hidden="true">←</span> Back
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
