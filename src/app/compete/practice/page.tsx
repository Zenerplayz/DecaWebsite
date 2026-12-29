"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, Clock, History, RotateCcw, XCircle } from "lucide-react";
import "./practice.css";
import { CLUSTER_TRACKS, CHAPTER_LINKS } from "@/data/chapter";
import { drawSet, getClusterQuestions, practiceQuestions, shuffle, type ExamLevel } from "@/data/questions";
import type { PracticeQuestion } from "@/data/types";
import { PageHeader } from "@/components/PageHeader";

type ClusterSlug =
  | "marketing"
  | "finance"
  | "hospitality-tourism"
  | "entrepreneurship"
  | "business-management";

type DifficultyFilter = "all" | "easy" | "medium" | "hard";
type PracticeLength = 10 | 25 | 100 | "all";
type PracticeMode = "instant" | "exam";
type SessionStage = "setup" | "active" | "summary";
type ReviewFilter = "all" | "missed" | "correct";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;
const MISTAKES_STORAGE_KEY = "sycamore-deca-mistakes-v1";
const EXAM_DURATION_SECONDS = 60 * 60;

type MistakesStore = Partial<Record<ClusterSlug, number[]>>;

function isValidCluster(slug: string | null): slug is ClusterSlug {
  return (
    slug === "marketing" ||
    slug === "finance" ||
    slug === "hospitality-tourism" ||
    slug === "entrepreneurship" ||
    slug === "business-management"
  );
}

function formatSeconds(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function shuffleChoices(q: PracticeQuestion): PracticeQuestion {
  const order = shuffle([0, 1, 2, 3]);
  const newChoices = order.map((idx) => q.choices[idx]) as [
    string,
    string,
    string,
    string,
  ];
  const newCorrectIndex = order.indexOf(q.correctIndex);
  return {
    ...q,
    choices: newChoices,
    correctIndex: newCorrectIndex,
  };
}

function readMistakesStore(): MistakesStore {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MISTAKES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const store: MistakesStore = {};
    for (const { slug } of CLUSTER_TRACKS) {
      const ids = parsed?.[slug];
      if (!isValidCluster(slug) || !Array.isArray(ids)) continue;
      const saved = new Set(ids);
      store[slug] = getClusterQuestions(slug).filter(q => saved.has(q.id)).map(q => q.id);
    }
    return store;
  } catch {
    return {};
  }
}

function writeMistakesStore(store: MistakesStore) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const queryCluster = searchParams.get("cluster");

  const [navOpen, setNavOpen] = useState(false);
  const [showSubjects, setShowSubjects] = useState(!isValidCluster(queryCluster));
  const [selectedCluster, setSelectedCluster] = useState<ClusterSlug>(
    isValidCluster(queryCluster) ? queryCluster : "marketing"
  );
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("all");
  const [lengthChoice, setLengthChoice] = useState<PracticeLength>(25);
  const [examLevel, setExamLevel] = useState<ExamLevel>("district");
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("instant");
  const [stage, setStage] = useState<SessionStage>("setup");

  const [sessionQuestions, setSessionQuestions] = useState<PracticeQuestion[]>([]);
  const [sessionTitle, setSessionTitle] = useState<string>("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const startedAt = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [mistakesStore, setMistakesStore] = useState<MistakesStore>({});

  useEffect(() => {
    setMistakesStore(readMistakesStore());
  }, []);

  useEffect(() => {
    if (isValidCluster(queryCluster)) {
      setSelectedCluster(queryCluster);
      setShowSubjects(false);
    } else {
      setShowSubjects(true);
    }
  }, [queryCluster]);

  const activeClusterMeta = useMemo(
    () =>
      CLUSTER_TRACKS.find((c) => c.slug === selectedCluster) ??
      CLUSTER_TRACKS[0],
    [selectedCluster]
  );

  const clusterPool = useMemo(
    () => getClusterQuestions(selectedCluster),
    [selectedCluster]
  );

  const availablePool = useMemo(() => {
    return clusterPool.filter(
      (q) => difficultyFilter === "all" || q.difficulty === difficultyFilter
    );
  }, [clusterPool, difficultyFilter]);

  const categoriesInPool = useMemo(() => {
    return Array.from(new Set(availablePool.map((q) => q.category)));
  }, [availablePool]);

  const savedMistakesForCluster = useMemo(() => {
    const ids = new Set(mistakesStore[selectedCluster] ?? []);
    return clusterPool.filter((q) => ids.has(q.id));
  }, [mistakesStore, selectedCluster, clusterPool]);

  const syncMistake = useCallback(
    (question: PracticeQuestion, pickedIndex: number) => {
      setMistakesStore((prev) => {
        const clusterKey = question.clusterId as ClusterSlug;
        const currentSet = new Set(prev[clusterKey] ?? []);
        if (pickedIndex === question.correctIndex) {
          currentSet.delete(question.id);
        } else {
          currentSet.add(question.id);
        }
        const next: MistakesStore = {
          ...prev,
          [clusterKey]: Array.from(currentSet),
        };
        writeMistakesStore(next);
        return next;
      });
    },
    []
  );

  const finishPracticing = useCallback(() => {
    // Record any answered misses in Exam Mode when grading at submission
    if (practiceMode === "exam") {
      setMistakesStore((prev) => {
        const next: MistakesStore = { ...prev };
        for (const q of sessionQuestions) {
          const picked = answers[q.id];
          if (picked === undefined) continue;
          const clusterKey = q.clusterId as ClusterSlug;
          const set = new Set(next[clusterKey] ?? []);
          if (picked === q.correctIndex) {
            set.delete(q.id);
          } else {
            set.add(q.id);
          }
          next[clusterKey] = Array.from(set);
        }
        writeMistakesStore(next);
        return next;
      });
    }
    setReviewFilter(sessionQuestions.some(q => answers[q.id] !== q.correctIndex) ? "missed" : "all");
    setStage("summary");
  }, [practiceMode, sessionQuestions, answers]);

  useEffect(() => {
    if (stage !== "active") return;
    const tick = () => {
      const seconds = Math.max(0, Math.floor((Date.now() - startedAt.current) / 1000));
      setElapsedSeconds(practiceMode === "exam" ? Math.min(seconds, EXAM_DURATION_SECONDS) : seconds);
    };
    const timer = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [stage, practiceMode]);

  useEffect(() => {
    if (
      stage === "active" &&
      practiceMode === "exam" &&
      elapsedSeconds >= EXAM_DURATION_SECONDS
    ) {
      finishPracticing();
    }
  }, [stage, practiceMode, elapsedSeconds, finishPracticing]);

  const startSession = (
    customQuestions?: PracticeQuestion[],
    customLabel?: string
  ) => {
    let selected: PracticeQuestion[];
    if (customQuestions) {
      selected = shuffle(customQuestions).map(shuffleChoices);
    } else {
      selected = drawSet(availablePool, targetSessionCount, examLevel).map(shuffleChoices);
    }
    if (selected.length === 0) return;

    startedAt.current = Date.now();
    setSessionQuestions(selected);
    const level = examLevel === "district" ? "District" : "State";
    setSessionTitle(customLabel ?? (lengthChoice === "all" ? activeClusterMeta.name : `${activeClusterMeta.name} · ${level}`));
    setCurrentIndex(0);
    setAnswers({});
    setElapsedSeconds(0);
    setReviewFilter("all");
    setStage("active");
  };

  const clearClusterMistakes = () => {
    setMistakesStore((prev) => {
      const next = { ...prev, [selectedCluster]: [] };
      writeMistakesStore(next);
      return next;
    });
  };

  const currentQuestion = sessionQuestions[currentIndex];
  const answeredCount = sessionQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;

  const selectAnswer = useCallback(
    (question: PracticeQuestion, choiceIndex: number) => {
      if (practiceMode === "exam" && Date.now() - startedAt.current >= EXAM_DURATION_SECONDS * 1000) {
        setElapsedSeconds(EXAM_DURATION_SECONDS);
        return;
      }
      setAnswers((prev) => ({
        ...prev,
        [question.id]: choiceIndex,
      }));
      if (practiceMode === "instant") {
        syncMistake(question, choiceIndex);
      }
    },
    [practiceMode, syncMistake]
  );

  useEffect(() => {
    if (stage !== "active" || !currentQuestion) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest(".navbar")) return;
      if (
        e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      const letterMap: Record<string, number> = {
        a: 0,
        "1": 0,
        b: 1,
        "2": 1,
        c: 2,
        "3": 2,
        d: 3,
        "4": 3,
      };
      if (key in letterMap) {
        if (
          practiceMode === "instant" &&
          answers[currentQuestion.id] !== undefined
        ) {
          return;
        }
        selectAnswer(currentQuestion, letterMap[key]);
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((prev) =>
          Math.min(sessionQuestions.length - 1, prev + 1)
        );
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    stage,
    currentQuestion,
    practiceMode,
    answers,
    sessionQuestions.length,
    selectAnswer,
  ]);

  const summaryStats = useMemo(() => {
    let correct = 0;
    let attempted = 0;

    const byTypeMap = new Map<
      string,
      { area: string; total: number; attempted: number; correct: number }
    >();

    for (const q of sessionQuestions) {
      const picked = answers[q.id];
      const isAttempted = picked !== undefined;
      const isCorrect = picked === q.correctIndex;

      if (isAttempted) attempted += 1;
      if (isCorrect) correct += 1;

      const existing = byTypeMap.get(q.category) ?? {
        area: q.category,
        total: 0,
        attempted: 0,
        correct: 0,
      };
      existing.total += 1;
      if (isAttempted) existing.attempted += 1;
      if (isCorrect) existing.correct += 1;
      byTypeMap.set(q.category, existing);
    }

    const breakdown = Array.from(byTypeMap.values()).sort((a, b) => {
      const accA = a.attempted ? a.correct / a.attempted : 2;
      const accB = b.attempted ? b.correct / b.attempted : 2;
      return accA - accB;
    });

    const total = sessionQuestions.length;
    const accuracyOverall = total > 0 ? Math.round((correct / total) * 100) : 0;
    const accuracyAttempted =
      attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return {
      total,
      attempted,
      correct,
      accuracyOverall,
      accuracyAttempted,
      breakdown,
    };
  }, [sessionQuestions, answers]);

  const filteredReviewQuestions = useMemo(() => {
    return sessionQuestions.filter((q) => {
      const isCorrect = answers[q.id] === q.correctIndex;
      if (reviewFilter === "missed") return !isCorrect;
      if (reviewFilter === "correct") return isCorrect;
      return true;
    });
  }, [sessionQuestions, answers, reviewFilter]);

  const targetSessionCount =
    lengthChoice === "all"
      ? availablePool.length
      : Math.min(lengthChoice, availablePool.length);

  useEffect(() => {
    if (stage === "setup" && !sessionQuestions.length) return;
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [stage, currentIndex, sessionQuestions]);

  function requestFinish() {
    const skipped = sessionQuestions.length - answeredCount;
    if (practiceMode === "exam" && skipped && !window.confirm(
      `Submit with ${skipped} unanswered? They count against your score.`
    )) return;
    finishPracticing();
  }

  const remainingExamSeconds = Math.max(0, EXAM_DURATION_SECONDS - elapsedSeconds);
  const lowTimeWarning =
    practiceMode === "exam" && remainingExamSeconds <= 300;

const study = practiceMode === "instant";
  const setupOnly = stage === "setup";
  const currentAnswer = currentQuestion && answers[currentQuestion.id];
  const last = currentIndex === sessionQuestions.length - 1;
  const mistakes = sessionQuestions.filter(q => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex);
  const weakest = summaryStats.breakdown.find(row => row.correct < row.attempted);
  const untouched = summaryStats.breakdown.filter(row => !row.attempted);
  const questionCount = (n: number) => n === 1 ? "1 question" : `${n} questions`;
  const modeText = study ? "Study" : "Exam · 60 min";

  useEffect(() => {
    if (stage !== "active") return;
    const media = window.matchMedia("(min-width: 960px)");
    const update = () => setNavOpen(media.matches);
    update();
    media.addEventListener("change",update);
    return () => media.removeEventListener("change",update);
  },[stage]);

  if (setupOnly) return <div ref={panel} tabIndex={-1} className="setup">
    <PageHeader back title="Practice tests"
      action={<p className="meta">{practiceQuestions.length.toLocaleString("en-US")} unofficial questions · <a className="inline-link" href={CHAPTER_LINKS.decaCompete} target="_blank" rel="noreferrer">Official samples <ArrowUpRight /></a></p>}/>
    <div className="wrap setup-grid" role="region" aria-label="Practice settings">
      <div>
        <div className="setting subject-setting">
          <div className="between">
            <h2>Subject</h2>
            {isValidCluster(queryCluster) && <button type="button" className="text-link" aria-controls="subject-options" aria-expanded={showSubjects} onClick={() => setShowSubjects(!showSubjects)}>
              {showSubjects ? "Close" : "Change subject"}<ChevronDown />
            </button>}
          </div>
          <div className="choose-subject" id="subject-options">
            {CLUSTER_TRACKS.filter(track => showSubjects || track.slug === selectedCluster).map(track => {
              const active = selectedCluster === track.slug;
              const saved = mistakesStore[track.slug as ClusterSlug]?.length ?? 0;
              return <button type="button" key={track.slug} data-slug={track.slug} aria-pressed={active} onClick={() => {
                setSelectedCluster(track.slug as ClusterSlug);
                if (isValidCluster(queryCluster)) setShowSubjects(!showSubjects);
              }}>
                <span className="selection">{active && <Check />}</span>
                <span>{track.name}{saved > 0 && <small> · {saved} saved</small>}</span>
                <span className="meta">{getClusterQuestions(track.slug).length}</span>
              </button>;
            })}
          </div>
        </div>
        <div className="setting">
          <h2>Difficulty</h2>
          <div className="choices">
            {(["all","easy","medium","hard"] as const).map(value =>
              <button type="button" key={value} aria-pressed={difficultyFilter === value} onClick={() => setDifficultyFilter(value)}>
                {value[0].toUpperCase() + value.slice(1)}
              </button>)}
          </div>
        </div>
        <div className="setting">
          <h2>Questions</h2>
          <div className="choices">
            {([10,25,100,"all"] as const).map(value =>
              <button type="button" key={value} aria-pressed={lengthChoice === value} onClick={() => setLengthChoice(value)}>
                {value === "all" ? `All (${availablePool.length})` : value}
              </button>)}
          </div>
          {lengthChoice !== "all" && targetSessionCount < lengthChoice && <p className="meta">Only {targetSessionCount} questions match this difficulty.</p>}
        </div>
        <div className="setting">
          <h2>Exam level</h2>
          <div className="choices">
            {(["district","state"] as const).map(level =>
              <button type="button" key={level} disabled={lengthChoice === "all"} aria-pressed={examLevel === level && lengthChoice !== "all"} onClick={() => setExamLevel(level)}>
                {level === "district" ? "District" : "State"}
              </button>)}
          </div>
          <p className="meta">{lengthChoice === "all" ? "The full bank includes every matching question across both levels." :
            lengthChoice === 100 && difficultyFilter === "all" ? "This set matches the full exam’s topic mix." :
            "For the full topic mix, choose All difficulties and 100 questions."}</p>
        </div>
        <div className="setting">
          <h2>Mode</h2>
          <div className="choices">
            <button type="button" aria-pressed={study} onClick={() => setPracticeMode("instant")}>Study</button>
            <button type="button" aria-pressed={!study} onClick={() => setPracticeMode("exam")}>Exam · 60 min</button>
          </div>
          <p className="meta">{study ? "See the explanation after each answer." : "Change answers until you submit. Feedback appears at the end."}</p>
        </div>
      </div>
      <aside className="session-column">
        <div className="launch dark">
          <div aria-live="polite">
            <span className="launch-heading">Your set</span>
            <h2>{activeClusterMeta.shortName}</h2>
            <p>{questionCount(targetSessionCount)} · {modeText}</p>
          </div>
          <button className="btn gold" disabled={!targetSessionCount} onClick={() => startSession()}>
            {study ? "Start practice" : "Start exam"} <ArrowRight />
          </button>
        </div>
        {savedMistakesForCluster.length > 0 && <div className="saved between">
          <button className="text-link" onClick={() => startSession(savedMistakesForCluster, activeClusterMeta.shortName + " · Past mistakes")}>
            <History />Retry past mistakes ({savedMistakesForCluster.length})
          </button>
          <button className="text-link" onClick={() => {if (window.confirm("Clear saved mistakes for this subject?")) clearClusterMistakes()}}>Clear</button>
        </div>}
        <details className="topics">
          <summary>Topics in this bank ({categoriesInPool.length})</summary>
          <ul>{categoriesInPool.map(area => <li key={area}>{area}</li>)}</ul>
        </details>
      </aside>
    </div>
  </div>;

  if (stage === "active" && currentQuestion) return <div className="wrap session" role="region" ref={panel} tabIndex={-1} aria-label="Practice question">
    <div className="session-top between">
      <h1>{sessionTitle}</h1>
      <div className="flow">
        <span className={lowTimeWarning ? "timer warning" : "timer"}><Clock />{study ? formatSeconds(elapsedSeconds) : formatSeconds(remainingExamSeconds) + " left"}</span>
        <button type="button" className="text-link" onClick={() => {
          if (!answeredCount || window.confirm("Leave this set and discard your score?")) setStage("setup");
        }}>Switch subject</button>
      </div>
    </div>
    {lowTimeWarning && <p role="alert" className="warning">Five minutes or less remaining.</p>}
    <div className="session-grid">
      <div>
        <div className="between question-meta">
          <strong>Question {currentIndex+1} of {sessionQuestions.length}</strong>
          <span>{study ? currentQuestion.category + " · " + currentQuestion.difficulty : "Exam"}</span>
        </div>
        <h2 className="question">{currentQuestion.prompt}</h2>
        <div className="options">
          {currentQuestion.choices.map((choice,idx) => {
            const picked = currentAnswer === idx;
            const graded = study && currentAnswer !== undefined;
            const right = graded && idx === currentQuestion.correctIndex;
            const wrong = graded && !right && picked;
            return <button type="button" key={choice} className={`option ${right ? "right" : wrong ? "wrong" : picked ? "chosen" : ""}`}
              aria-pressed={picked} disabled={graded} onClick={() => selectAnswer(currentQuestion,idx)}>
              <span className="letter">{OPTION_LETTERS[idx]}</span>
              <span>{choice}</span>
              {right && <CheckCircle2 aria-label="Correct answer"/>}
              {wrong && <XCircle aria-label="Incorrect answer"/>}
            </button>;
          })}
        </div>
        {study && currentAnswer !== undefined && <div role="status" className="reason">
          <strong>{currentAnswer === currentQuestion.correctIndex ? "Correct" : "Incorrect"} · Answer {OPTION_LETTERS[currentQuestion.correctIndex]}</strong>
          <p>{currentQuestion.explanation}</p>
        </div>}
        <div className="question-nav">
          <button type="button" className="btn secondary" disabled={currentIndex === 0} onClick={() => setCurrentIndex(currentIndex - 1)}><ArrowLeft /> Previous</button>
          {!last && <button type="button" className="btn next" onClick={() => setCurrentIndex(currentIndex + 1)}>Next question <ArrowRight /></button>}
          <button type="button" className={last ? "btn" : "text-link finish"} onClick={requestFinish}>Finish set</button>
        </div>
        <p className="shortcuts meta"><kbd>A</kbd> – <kbd>D</kbd> to answer · <kbd>←</kbd> <kbd>→</kbd> to navigate</p>
      </div>
      <aside className="navigator">
        <button type="button" aria-expanded={navOpen} aria-controls="question-map" className="between" onClick={() => setNavOpen(!navOpen)}>
          Questions · {answeredCount} of {sessionQuestions.length} answered <ChevronDown />
        </button>
        <div className="track"><span style={{transform:`scaleX(${answeredCount/sessionQuestions.length})`}}/></div>
        <div hidden={!navOpen} id="question-map">
          <div className="tiles">
            {sessionQuestions.map((q,idx) => {
              const pick = answers[q.id];
              const status = pick === undefined ? "unanswered" : !study ? "answered" : pick === q.correctIndex ? "correct" : "incorrect";
              return <button key={q.id} type="button" aria-current={idx === currentIndex ? "step" : undefined}
                aria-label={`Question ${idx+1}, ${status}`} className={status} onClick={() => {
                  setCurrentIndex(idx);
                  if (window.matchMedia("(max-width: 959px)").matches) {
                    setNavOpen(false);
                    panel.current?.focus();
                    panel.current?.scrollIntoView({block:"start"});
                  }
                }}>{idx + 1}</button>;
            })}
          </div>
        </div>
      </aside>
    </div>
    <a className="text-link session-samples" href={CHAPTER_LINKS.decaCompete} target="_blank" rel="noreferrer">Official samples <ArrowUpRight /></a>
  </div>;

  const {total, correct, attempted, accuracyOverall, accuracyAttempted, breakdown} = summaryStats;
  const topicScore = (row: typeof breakdown[number]) =>
    <div key={row.area} className="topic-score">
      <span>{row.area}</span>
      <span>{row.attempted ? row.correct + " of " + row.attempted : "Skipped"}{row.attempted > 0 && row.total > row.attempted && <small> · {row.total - row.attempted} skipped</small>}</span>
    </div>;

  return <div ref={panel} tabIndex={-1} className="wrap results">
    <div className="result-header">
      <div>
        <p className="kicker">{sessionTitle} · {formatSeconds(elapsedSeconds)}</p>
        <h1>{accuracyOverall}% <span>{correct} / {total} correct</span></h1>
        <p>{correct} correct · {attempted - correct} incorrect · {total-attempted} skipped</p>
        <p className="meta">Attempted {attempted} of {total} questions{attempted ? ` · ${accuracyAttempted}% accuracy on answered questions` : ""}</p>
      </div>
      <div className="result-actions">
        {!!mistakes.length && <button className="btn gold" onClick={() => startSession(mistakes,activeClusterMeta.shortName + " · Missed questions")}>
          Retry missed ({mistakes.length}) <ArrowRight />
        </button>}
        {weakest && <button className="text-link" onClick={() => startSession(sessionQuestions.filter(q => q.category === weakest.area),activeClusterMeta.shortName+" · "+weakest.area)}>Practice this topic · {weakest.area}</button>}
        <div className="flow">
          <button className={mistakes.length ? "text-link" : "btn"} onClick={() => startSession()}><RotateCcw />New set</button>
          <button className="text-link" onClick={() => setStage("setup")}>Switch subject</button>
        </div>
      </div>
    </div>
    <div className="result-grid">
      <div className="breakdown">
        <h2>Results by topic</h2>
        <p className="meta">Your overall score includes skips. Topic scores count answered questions only.</p>
        {breakdown.filter(row => row.attempted).map(topicScore)}
        {untouched.length > 0 && <details className="topics">
          <summary>Skipped topics ({untouched.length})</summary>
          {untouched.map(topicScore)}
        </details>}
      </div>
      <div>
        <h2>Review your answers</h2>
        <div className="choices filters">
          {([["all",`All (${total})`],["missed",`Missed / skipped (${total-correct})`],["correct",`Correct (${correct})`]] as const).map(([value,label]) =>
            <button key={value} type="button" aria-pressed={value === reviewFilter} onClick={() => setReviewFilter(value)}>{label}</button>)}
        </div>
        {!filteredReviewQuestions.length && <p>No questions in this group.</p>}
        {filteredReviewQuestions.map((q,idx) => {
          const pick = answers[q.id];
          const right = pick === q.correctIndex;
          const missed = pick !== undefined && !right;
          return <details className="review" key={reviewFilter + q.id} open={idx === 0}>
            <summary>
              <span className="meta">{sessionQuestions.indexOf(q)+1}. {q.category} · {q.difficulty}</span>
              <span className={missed ? "wrong-text" : right ? "right-text" : "meta"}>{right ? "Correct" : missed ? "Incorrect" : "Skipped"}</span>
              <ChevronDown />
              <span className="prompt">{q.prompt}</span>
            </summary>
            {missed && <p className="wrong-text">Your answer · {OPTION_LETTERS[pick]}. {q.choices[pick]}</p>}
            <p className="right-text"><CheckCircle2 /> <span>Correct answer · {OPTION_LETTERS[q.correctIndex]}. {q.choices[q.correctIndex]}</span></p>
            <p>{q.explanation}</p>
          </details>;
        })}
      </div>
    </div>
  </div>;
}


export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-ink-700">
          Loading questions…
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
