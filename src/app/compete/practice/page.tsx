"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Flag,
  History,
  Info,
  RotateCcw,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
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

  return (
    <div>
      <PageHeader
        eyebrow={`Practice bank · ${practiceQuestions.length.toLocaleString("en-US")} Questions`}
        title="Practice Tests"
        description="Pick a cluster and a set length. Study mode explains each answer as you go. Exam mode gives you 60 minutes and saves feedback for the end."
      />

      <section className="bg-stone-50 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/compete"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-pine-900 hover:text-gold-600 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Compete
            </Link>

            <div className="inline-flex flex-wrap items-center gap-3 rounded-sm border border-ink-900/15 bg-white px-3 py-1.5 text-[11px] text-ink-700">
              <span className="inline-flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-gold-600 shrink-0" />
                <span>
                  These are unofficial practice questions.
                </span>
              </span>
              <a
                href={CHAPTER_LINKS.decaCompete}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-pine-900 underline underline-offset-2 hover:text-gold-600"
              >
                Official DECA events and samples ↗
              </a>
            </div>
          </div>

          {/* ===================== STAGE 1: SETUP ===================== */}
          {stage === "setup" && (
            <div ref={panel} tabIndex={-1} aria-label="Practice settings" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-6">
                <div className="border border-ink-900/15 bg-white p-6">
                  <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    Step 01 · Choose One Cluster
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-ink-900">
                    Choose the cluster for your event.
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {CLUSTER_TRACKS.map((track) => {
                      const isSelected = track.slug === selectedCluster;
                      const count = getClusterQuestions(track.slug).length;
                      const clusterMistakes =
                        (mistakesStore[track.slug as ClusterSlug] ?? []).length;
                      return (
                        <button
                          key={track.slug}
                          aria-pressed={isSelected}
                          type="button"
                          onClick={() =>
                            setSelectedCluster(track.slug as ClusterSlug)
                          }
                          className={`flex flex-col border p-4 text-left transition-colors sm:last:odd:col-span-2 ${
                            isSelected
                              ? "border-pine-900 bg-pine-900 text-white"
                              : "border-ink-900/15 bg-stone-50 text-ink-900 hover:border-pine-900"
                          }`}
                        >
                          <div className="flex w-full flex-wrap items-center justify-between gap-2">
                            <span
                              className={`font-mono-label text-xs font-semibold ${
                                isSelected ? "text-gold-400" : "text-gold-600"
                              }`}
                            >
                              {track.num}
                            </span>
                            <div className="flex items-center gap-2">
                              {clusterMistakes > 0 && (
                                <span
                                  className={`rounded-sm px-1.5 py-0.5 font-mono-label text-[10px] font-bold ${
                                    isSelected
                                      ? "bg-gold-500 text-pine-950"
                                      : "bg-red-50 text-red-700"
                                  }`}
                                >
                                  {clusterMistakes} saved misses
                                </span>
                              )}
                              <span
                                className={`font-mono-label text-[11px] ${
                                  isSelected
                                    ? "text-stone-200/85"
                                    : "text-ink-500"
                                }`}
                              >
                                {count} Qs
                              </span>
                            </div>
                          </div>
                          <p className="mt-2 text-base font-bold">
                            {track.name}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border border-ink-900/15 bg-white p-5">
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                      Step 02 · Difficulty
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: "all", label: "All" },
                          { id: "easy", label: "Easy" },
                          { id: "medium", label: "Medium" },
                          { id: "hard", label: "Hard" },
                        ] as const
                      ).map((level) => {
                        const active = difficultyFilter === level.id;
                        return (
                          <button
                            key={level.id}
                            aria-pressed={active}
                            type="button"
                            onClick={() => setDifficultyFilter(level.id)}
                            className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? "border-pine-900 bg-pine-900 text-white"
                                : "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900"
                            }`}
                          >
                            {level.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border border-ink-900/15 bg-white p-5">
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                      Step 03 · Length
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 10, label: "10 Qs" },
                          { id: 25, label: "25 Qs" },
                          { id: 100, label: "100 Qs" },
                          { id: "all", label: `All (${availablePool.length})` },
                        ] as const
                      ).map((opt) => {
                        const active = lengthChoice === opt.id;
                        return (
                          <button
                            key={String(opt.id)}
                            aria-pressed={active}
                            type="button"
                            onClick={() => setLengthChoice(opt.id)}
                            className={`rounded-sm border px-2.5 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? "border-pine-900 bg-pine-900 text-white"
                                : "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border border-ink-900/15 bg-white p-5">
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                      Step 04 · Exam level
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      {(["district", "state"] as const).map((level) => (
                        <button
                          key={level}
                          type="button"
                          disabled={lengthChoice === "all"}
                          aria-pressed={examLevel === level && lengthChoice !== "all"}
                          onClick={() => setExamLevel(level)}
                          className={`rounded-sm border px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                            examLevel === level && lengthChoice !== "all"
                              ? "border-pine-900 bg-pine-900 text-white"
                              : "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900"
                          }`}
                        >
                          {level === "district" ? "District" : "State"}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-700">
                      {lengthChoice === "all"
                        ? "Full bank includes every matching question."
                        : "Select 100 Qs and All difficulties to match the full exam’s topic mix."}
                    </p>
                  </div>

                  <div className="border border-ink-900/15 bg-white p-5">
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                      Step 05 · Mode
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        aria-pressed={practiceMode === "instant"}
                        onClick={() => setPracticeMode("instant")}
                        className={`rounded-sm border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          practiceMode === "instant"
                            ? "border-pine-900 bg-pine-900 text-white"
                            : "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900"
                        }`}
                      >
                        Study
                        <span className="block text-[10px] font-normal opacity-80">
                          Instant check
                        </span>
                      </button>
                      <button
                        type="button"
                        aria-pressed={practiceMode === "exam"}
                        onClick={() => setPracticeMode("exam")}
                        className={`rounded-sm border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          practiceMode === "exam"
                            ? "border-pine-900 bg-pine-900 text-white"
                            : "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900"
                        }`}
                      >
                        Exam · 60 min
                        <span className="block text-[10px] font-normal opacity-80">
                          Feedback at the end
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ready Summary Panel */}
              <div className="lg:col-span-4 space-y-4">
                <div className="border border-pine-900 bg-pine-900 p-6 text-white sticky top-24">
                  <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                    Session Preview
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight">
                    {activeClusterMeta.name}
                  </h3>
                  <p className="mt-2 text-sm text-stone-100/80">
                    {targetSessionCount} questions pulled from{" "}
                    {availablePool.length} matching ·{" "}
                    {practiceMode === "instant"
                      ? "Feedback after each answer"
                      : "60 minutes for this set"}
                  </p>

                  <button
                    type="button"
                    disabled={availablePool.length === 0}
                    onClick={() => startSession()}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-gold-500 px-5 py-3 text-sm font-bold text-pine-950 transition-colors hover:bg-gold-400 disabled:opacity-50"
                  >
                    Start {activeClusterMeta.shortName} ({targetSessionCount} Qs)
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {savedMistakesForCluster.length > 0 && (
                    <div className="mt-4 border-t border-white/15 pt-4 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-gold-400">
                          <History className="h-3.5 w-3.5" />
                          Past mistakes on this device ({savedMistakesForCluster.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => { if (window.confirm("Clear saved mistakes for this cluster?")) clearClusterMistakes(); }}
                          className="inline-flex items-center gap-1 text-[11px] text-stone-200/70 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          startSession(
                            savedMistakesForCluster,
                            `${activeClusterMeta.shortName} · Past Mistakes`
                          )
                        }
                        className="flex w-full items-center justify-center gap-2 rounded-sm border border-gold-400/60 bg-pine-950 px-4 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-pine-800"
                      >
                        Retry past mistakes ({savedMistakesForCluster.length})
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <details className="mt-5 border-t border-white/15 pt-4">
                    <summary className="cursor-pointer font-mono-label text-[11px] uppercase tracking-wider text-stone-200/75 mb-2.5">
                      Topics ({categoriesInPool.length})
                    </summary>
                    <div className="flex flex-wrap gap-1.5">
                      {categoriesInPool.map((area) => (
                        <span
                          key={area}
                          className="rounded-sm bg-pine-950/90 border border-white/15 px-2.5 py-1 text-[11px] text-stone-100"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </details>
                </div>
              </div>
            </div>
          )}

          {/* ===================== STAGE 2: ACTIVE QUESTION UI ===================== */}
          {stage === "active" && currentQuestion && (
            <div ref={panel} tabIndex={-1} aria-label="Practice question" className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Main Focused Question Card */}
              <div className="lg:col-span-8 space-y-4">
                {lowTimeWarning && (
                  <div className="flex items-center gap-2 border border-amber-500 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950">
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                    <span>
                      Five minutes or less remaining.
                    </span>
                  </div>
                )}

                <div className="border border-ink-900/15 bg-white">
                  {/* Card Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-pine-900 px-5 py-3.5 text-white">
                    {practiceMode === "instant" ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-sm bg-gold-500 px-2 py-0.5 font-mono-label text-[11px] font-bold uppercase tracking-wider text-pine-950">
                          {currentQuestion.category}
                        </span>
                        <span className="rounded-sm border border-white/20 px-2 py-0.5 font-mono-label text-[11px] uppercase text-stone-100">
                          {currentQuestion.difficulty}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm font-semibold">Exam</span>
                    )}
                    <span className="font-mono-label text-xs font-semibold text-stone-200">
                      {practiceMode === "exam" && <span className="lg:hidden">{formatSeconds(remainingExamSeconds)} left · </span>}
                      Question {String(currentIndex + 1).padStart(2, "0")} /{" "}
                      {String(sessionQuestions.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Stem & Options */}
                  <div className="p-6 sm:p-8">
                    <h2 className="text-lg sm:text-xl font-bold leading-snug text-ink-900">
                      {currentQuestion.prompt}
                    </h2>

                    <div className="mt-6 space-y-3">
                      {currentQuestion.choices.map((choice, idx) => {
                        const selectedIdx = answers[currentQuestion.id];
                        const isPicked = selectedIdx === idx;
                        const isCorrectChoice =
                          idx === currentQuestion.correctIndex;
                        const hasAnswered = selectedIdx !== undefined;
                        const showImmediateGrade =
                          practiceMode === "instant" && hasAnswered;

                        let cardClasses =
                          "border-ink-900/15 bg-stone-50/70 text-ink-900 hover:border-pine-900 hover:bg-white";
                        let badgeClasses =
                          "border-ink-900/20 bg-white text-ink-900";

                        if (showImmediateGrade) {
                          if (isCorrectChoice) {
                            cardClasses =
                              "border-pine-700 bg-pine-50 text-pine-950";
                            badgeClasses =
                              "border-pine-700 bg-pine-700 text-white";
                          } else if (isPicked) {
                            cardClasses =
                              "border-red-600 bg-red-50 text-red-950";
                            badgeClasses =
                              "border-red-600 bg-red-600 text-white";
                          } else {
                            cardClasses =
                              "border-stone-200 bg-white text-ink-700";
                            badgeClasses =
                              "border-stone-200 bg-stone-100 text-ink-500";
                          }
                        } else if (isPicked) {
                          cardClasses =
                            "border-pine-900 bg-pine-900 text-white";
                          badgeClasses =
                            "border-gold-500 bg-gold-500 text-pine-950";
                        }

                        return (
                          <button
                            key={choice}
                            aria-pressed={isPicked}
                            type="button"
                            disabled={practiceMode === "instant" && hasAnswered}
                            onClick={() => selectAnswer(currentQuestion, idx)}
                            className={`group flex w-full items-center justify-between gap-4 border p-4 text-left transition-colors ${cardClasses}`}
                          >
                            <div className="flex min-w-0 items-start gap-3.5">
                              <span
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border font-mono-label text-xs font-bold transition-colors ${badgeClasses}`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span className="min-w-0 [overflow-wrap:anywhere] text-sm sm:text-base font-medium leading-snug pt-0.5">
                                {choice}
                              </span>
                            </div>

                            {showImmediateGrade && isCorrectChoice && (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-pine-700" />
                            )}
                            {showImmediateGrade &&
                              isPicked &&
                              !isCorrectChoice && (
                                <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                              )}
                          </button>
                        );
                      })}
                    </div>

                    {practiceMode === "instant" &&
                      answers[currentQuestion.id] !== undefined && (
                        <div role="status" className="mt-6 border-l-4 border-gold-500 bg-stone-100 p-4">
                          <p className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-pine-900">
                            {answers[currentQuestion.id] === currentQuestion.correctIndex ? "Correct" : "Incorrect"} · Answer {OPTION_LETTERS[currentQuestion.correctIndex]}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-ink-900">
                            {currentQuestion.explanation}
                          </p>
                        </div>
                      )}
                  </div>

                  {/* Card Footer Navigation */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50 px-5 py-4">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() =>
                        setCurrentIndex((prev) => Math.max(0, prev - 1))
                      }
                      className="inline-flex items-center gap-1.5 rounded-sm border border-ink-900/20 bg-white px-4 py-2 text-xs font-bold text-ink-900 hover:border-pine-900 disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={requestFinish}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-pine-900/25 bg-white px-4 py-2 text-xs font-bold text-pine-900 hover:border-pine-900 hover:bg-pine-50"
                      >
                        <Flag className="h-3.5 w-3.5 text-gold-600" />
                        Done Practicing
                      </button>

                      {currentIndex < sessionQuestions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setCurrentIndex((prev) =>
                              Math.min(sessionQuestions.length - 1, prev + 1)
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-sm bg-pine-900 px-4 py-2 text-xs font-bold text-white hover:bg-pine-800"
                        >
                          Next Question
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={requestFinish}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500 px-4 py-2 text-xs font-bold text-pine-950 hover:bg-gold-400"
                        >
                          Finish &amp; See Breakdown
                          <BarChart3 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-ink-500 px-1">
                  Keyboard shortcuts: press{" "}
                  <kbd className="font-mono-label">A</kbd>–
                  <kbd className="font-mono-label">D</kbd> to answer and{" "}
                  <kbd className="font-mono-label">←</kbd>{" "}
                  <kbd className="font-mono-label">→</kbd> to move between
                  questions.
                </p>
              </div>

              {/* Right Sidebar Session Navigator */}
              <div className="lg:col-span-4 space-y-4">
                <div className="border border-ink-900/15 bg-white p-5 space-y-5">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                    <div>
                      <span className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-gold-600">
                        Active Cluster
                      </span>
                      <p className="text-sm font-bold text-ink-900">
                        {sessionTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!answeredCount || window.confirm("Leave this set and discard your score?")) setStage("setup");
                      }}
                      className="text-xs font-semibold text-pine-900 underline underline-offset-4 hover:text-gold-600"
                    >
                      Switch
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-ink-700 mb-2">
                      <span>
                        {answeredCount} of {sessionQuestions.length} answered
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono-label ${
                          lowTimeWarning
                            ? "font-bold text-amber-700"
                            : "text-ink-500"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {practiceMode === "exam"
                          ? `${formatSeconds(remainingExamSeconds)} left`
                          : formatSeconds(elapsedSeconds)}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden bg-stone-200">
                      <div
                        className="h-full bg-gold-500 transition-all duration-300"
                        style={{
                          width: `${
                            (answeredCount / sessionQuestions.length) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-ink-500 mb-2.5">
                      Question Navigator
                    </p>
                    <div className="grid grid-cols-5 gap-2 max-h-60 overflow-y-auto pr-1">
                      {sessionQuestions.map((q, idx) => {
                        const isCurrent = idx === currentIndex;
                        const picked = answers[q.id];
                        const isAnswered = picked !== undefined;
                        const isCorrect = picked === q.correctIndex;

                        let tileStyle =
                          "border-ink-900/15 bg-stone-50 text-ink-700 hover:border-pine-900";
                        if (practiceMode === "instant" && isAnswered) {
                          tileStyle = isCorrect
                            ? "border-pine-700 bg-pine-700 text-white"
                            : "border-red-600 bg-red-600 text-white";
                        } else if (isAnswered) {
                          tileStyle =
                            "border-pine-900 bg-pine-900 text-white";
                        }

                        return (
                          <button
                            key={q.id}
                            aria-current={isCurrent ? "step" : undefined}
                            aria-label={`Question ${idx + 1}, ${!isAnswered ? "unanswered" : practiceMode === "exam" ? "answered" : isCorrect ? "correct" : "incorrect"}`}
                            type="button"
                            onClick={() => setCurrentIndex(idx)}
                            className={`h-9 border font-mono-label text-xs font-bold transition-all ${tileStyle} ${
                              isCurrent
                                ? "ring-2 ring-gold-500 ring-offset-1"
                                : ""
                            }`}
                          >
                            {idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={requestFinish}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold-500 px-4 py-3 text-sm font-bold text-pine-950 hover:bg-gold-400 transition-colors"
                  >
                    <BarChart3 className="h-4 w-4" />
                    Done Practicing
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ===================== STAGE 3: SUMMARY & BREAKDOWN ===================== */}
          {stage === "summary" && (
            <div ref={panel} tabIndex={-1} aria-label="Results" className="space-y-8">
              {/* Top Score Hero Card */}
              <div className="border border-pine-900 bg-pine-900 p-6 sm:p-8 text-white">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                      Session Breakdown · {sessionTitle}
                    </span>
                    <div className="mt-2 flex items-baseline gap-4">
                      <span className="font-display text-6xl sm:text-7xl font-extrabold text-gold-500">
                        {summaryStats.accuracyOverall}%
                      </span>
                      <span className="text-base sm:text-lg text-stone-100/90">
                        {summaryStats.correct} / {summaryStats.total} correct
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-stone-200/80">
                      Attempted {summaryStats.attempted} of {summaryStats.total}{" "}
                      questions ({summaryStats.accuracyAttempted}% accuracy on
                      answered) · Time: {formatSeconds(elapsedSeconds)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {summaryStats.breakdown[0] &&
                      summaryStats.breakdown[0].correct <
                        summaryStats.breakdown[0].attempted && (
                        <button
                          type="button"
                          onClick={() =>
                            startSession(
                              sessionQuestions.filter(
                                (q) =>
                                  q.category === summaryStats.breakdown[0].area
                              ),
                              `${activeClusterMeta.shortName} · ${summaryStats.breakdown[0].area}`
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-4 py-2.5 text-xs font-bold text-pine-950 hover:bg-gold-400 transition-colors"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Practice this topic ({summaryStats.breakdown[0].area})
                        </button>
                      )}
                    {summaryStats.attempted > summaryStats.correct && (
                      <button
                        type="button"
                        onClick={() =>
                          startSession(
                            sessionQuestions.filter(
                              (q) =>
                                answers[q.id] !== undefined &&
                                answers[q.id] !== q.correctIndex
                            ),
                            `${activeClusterMeta.shortName} · Session Misses`
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-sm border border-gold-400/60 bg-pine-950 px-4 py-2.5 text-xs font-bold text-gold-400 hover:bg-pine-800 transition-colors"
                      >
                        <History className="h-3.5 w-3.5" />
                        Retry Missed (
                        {summaryStats.attempted - summaryStats.correct})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => startSession()}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-gold-400 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      New {activeClusterMeta.shortName} Set
                    </button>
                    <button
                      type="button"
                      onClick={() => setStage("setup")}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-4 py-2.5 text-xs font-bold text-white hover:border-gold-400 transition-colors"
                    >
                      Switch Cluster
                    </button>
                  </div>
                </div>
              </div>

              {/* Breakdown by Question Type (DECA Instructional Area) */}
              <div className="border border-ink-900/15 bg-white p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between border-b border-stone-200 pb-4">
                  <div>
                    <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                      Study priorities
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900">
                      Results by topic
                    </h2>
                  </div>
                  <p className="text-xs text-ink-500">
                    Your overall score includes skipped questions. Topic scores use only the questions you answered. Incorrect answers go into Past Mistakes.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {summaryStats.breakdown.map((row) => {
                    const pct =
                      row.attempted > 0
                        ? Math.round((row.correct / row.attempted) * 100)
                        : 0;
                    const isUntouched = row.attempted === 0;

                    let barColor = "bg-pine-700";
                    let statusLabel = "Strong";
                    let statusStyle = "bg-pine-50 text-pine-900";

                    if (isUntouched) {
                      barColor = "bg-stone-300";
                      statusLabel = "Skipped";
                      statusStyle = "bg-stone-100 text-ink-500";
                    } else if (pct < 50) {
                      barColor = "bg-red-600";
                      statusLabel = "Needs Work";
                      statusStyle = "bg-red-50 text-red-800";
                    } else if (pct < 80) {
                      barColor = "bg-gold-500";
                      statusLabel = "Review";
                      statusStyle = "bg-amber-50 text-amber-900";
                    }

                    return (
                      <div
                        key={row.area}
                        className="border border-ink-900/15 bg-stone-50/70 p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-ink-900">
                            {row.area}
                          </span>
                          <span
                            className={`rounded-sm px-2 py-0.5 font-mono-label text-[10px] font-bold uppercase ${statusStyle}`}
                          >
                            {statusLabel}
                          </span>
                        </div>

                        <div className="h-2.5 w-full overflow-hidden bg-stone-200">
                          <div
                            className={`h-full ${barColor} transition-all`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between font-mono-label text-xs text-ink-700">
                          <span>
                            {row.correct} correct · {row.attempted} answered · {row.total - row.attempted} skipped
                          </span>
                          <span className="font-bold text-ink-900">{isUntouched ? "—" : `${pct}%`}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Question-by-Question Review */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-ink-900">
                    Review your answers
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: "all", label: `All (${sessionQuestions.length})` },
                        {
                          id: "missed",
                          label: `Missed / Unanswered (${
                            sessionQuestions.length - summaryStats.correct
                          })`,
                        },
                        {
                          id: "correct",
                          label: `Correct (${summaryStats.correct})`,
                        },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        aria-pressed={reviewFilter === tab.id}
                        type="button"
                        onClick={() => setReviewFilter(tab.id)}
                        className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                          reviewFilter === tab.id
                            ? "border-pine-900 bg-pine-900 text-white"
                            : "border-ink-900/15 bg-white text-ink-700 hover:border-pine-900"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredReviewQuestions.map((q) => {
                  const picked = answers[q.id];
                  const isCorrect = picked === q.correctIndex;
                  const wasSkipped = picked === undefined;

                  return (
                    <div
                      key={q.id}
                      className="border border-ink-900/15 bg-white p-5 sm:p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-label text-xs font-bold uppercase text-gold-600">
                            {q.category}
                          </span>
                          <span className="text-ink-500">·</span>
                          <span className="font-mono-label text-xs capitalize text-ink-500">
                            {q.difficulty}
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 font-mono-label text-[11px] font-bold uppercase ${
                            isCorrect
                              ? "bg-pine-50 text-pine-900"
                              : wasSkipped
                                ? "bg-stone-100 text-ink-700"
                                : "bg-red-50 text-red-800"
                          }`}
                        >
                          {isCorrect
                            ? "Correct"
                            : wasSkipped
                              ? "Unanswered"
                              : "Incorrect"}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base font-bold text-ink-900">
                        {sessionQuestions.indexOf(q) + 1}. {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                        <div className="border border-stone-200 bg-stone-50 p-3">
                          <span className="font-mono-label uppercase text-[10px] text-ink-500 block">
                            Your Choice
                          </span>
                          <span
                            className={`mt-0.5 block font-semibold ${
                              isCorrect
                                ? "text-pine-900"
                                : wasSkipped
                                  ? "text-ink-500"
                                  : "text-red-700"
                            }`}
                          >
                            {wasSkipped
                              ? "Not answered"
                              : `${OPTION_LETTERS[picked]}. ${q.choices[picked]}`}
                          </span>
                        </div>

                        <div className="border border-pine-200 bg-pine-50/70 p-3">
                          <span className="font-mono-label uppercase text-[10px] text-pine-700 block">
                            Correct Answer
                          </span>
                          <span className="mt-0.5 block font-semibold text-pine-950">
                            {OPTION_LETTERS[q.correctIndex]}.{" "}
                            {q.choices[q.correctIndex]}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs leading-relaxed text-ink-700 border-t border-stone-200 pt-2.5">
                        <span className="font-bold text-pine-900">Why: </span>
                        {q.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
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
