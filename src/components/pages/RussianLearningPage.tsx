import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Lock,
  CheckCircle2,
  Play,
  Volume2,
  Flame,
  Zap,
  Trophy,
  ArrowLeft,
  RotateCcw,
  Sparkles,
} from "lucide-react";

type VocabItem = {
  ru: string;
  translit: string;
  en: string;
  exampleRu: string;
  exampleEn: string;
};

type QuizQuestion = {
  questionRu: string;
  translit: string;
  options: string[];
  correctAnswer: string;
};

type Stage = {
  id: number;
  titleRu: string;
  titleEn: string;
  descRu: string;
  descEn: string;
  xpReward: number;
  vocab: VocabItem[];
  quiz: QuizQuestion[];
};

const STAGES: Stage[] = [
  {
    id: 1,
    titleRu: "Алфавит и звуки",
    titleEn: "Cyrillic Alphabet & Sounds",
    descRu: "Первые русские буквы и базовое чтение",
    descEn: "First Russian letters and basic reading",
    xpReward: 50,
    vocab: [
      {
        ru: "А а — К к — М м — О о — Т т",
        translit: "A - K - M - O - T",
        en: "5 letters similar to English sounds",
        exampleRu: "Кот, там, мама",
        exampleEn: "Cat, there, mom",
      },
      {
        ru: "Р р (R) — С с (S) — Н н (N)",
        translit: "R - S - N",
        en: "Look like Latin letters, different sounds",
        exampleRu: "Нос, сон, рот",
        exampleEn: "Nose, dream, mouth",
      },
      {
        ru: "Д д (D) — Л л (L) — П п (P)",
        translit: "D - L - P",
        en: "Classic Cyrillic consonants",
        exampleRu: "Дом, стол, суп",
        exampleEn: "House, table, soup",
      },
    ],
    quiz: [
      {
        questionRu: "Как читается слово «Кот»?",
        translit: "Kot",
        options: ["Cat", "Dog", "House", "Water"],
        correctAnswer: "Cat",
      },
      {
        questionRu: "Что означает слово «Дом»?",
        translit: "Dom",
        options: ["Table", "House", "Book", "Friend"],
        correctAnswer: "House",
      },
    ],
  },
  {
    id: 2,
    titleRu: "Приветствия и вежливость",
    titleEn: "Greetings & Politeness",
    descRu: "Как поздороваться и поблагодарить",
    descEn: "How to say hello and thank people",
    xpReward: 50,
    vocab: [
      {
        ru: "Привет",
        translit: "Privet",
        en: "Hi / Hello (informal)",
        exampleRu: "Привет! Как дела?",
        exampleEn: "Hi! How are you?",
      },
      {
        ru: "Здравствуйте",
        translit: "Zdravstvuyte",
        en: "Hello (formal)",
        exampleRu: "Здравствуйте, рад вас видеть!",
        exampleEn: "Hello, nice to see you!",
      },
      {
        ru: "Спасибо",
        translit: "Spasibo",
        en: "Thank you",
        exampleRu: "Большое спасибо за помощь.",
        exampleEn: "Thank you very much for your help.",
      },
      {
        ru: "Пожалуйста",
        translit: "Pozhaluysta",
        en: "Please / You're welcome",
        exampleRu: "Пожалуйста, скажите мне.",
        exampleEn: "Please tell me.",
      },
    ],
    quiz: [
      {
        questionRu: "Спасибо",
        translit: "Spasibo",
        options: ["Goodbye", "Thank you", "Please", "Sorry"],
        correctAnswer: "Thank you",
      },
      {
        questionRu: "Здравствуйте",
        translit: "Zdravstvuyte",
        options: ["Hello (formal)", "Good night", "See you", "My name is"],
        correctAnswer: "Hello (formal)",
      },
    ],
  },
  {
    id: 3,
    titleRu: "Числа от 1 до 5",
    titleEn: "Numbers 1 to 5",
    descRu: "Счёт и базовые цифры на каждый день",
    descEn: "Counting and everyday numbers",
    xpReward: 50,
    vocab: [
      {
        ru: "Один",
        translit: "Odin",
        en: "One (1)",
        exampleRu: "У меня один вопрос.",
        exampleEn: "I have one question.",
      },
      {
        ru: "Два",
        translit: "Dva",
        en: "Two (2)",
        exampleRu: "Два кофе, пожалуйста.",
        exampleEn: "Two coffees, please.",
      },
      {
        ru: "Три",
        translit: "Tri",
        en: "Three (3)",
        exampleRu: "Три дня в Москве.",
        exampleEn: "Three days in Moscow.",
      },
      {
        ru: "Четыре / Пять",
        translit: "Chetyre / Pyat'",
        en: "Four (4) / Five (5)",
        exampleRu: "Пять минут до начала.",
        exampleEn: "Five minutes before the start.",
      },
    ],
    quiz: [
      {
        questionRu: "Три",
        translit: "Tri",
        options: ["One (1)", "Two (2)", "Three (3)", "Five (5)"],
        correctAnswer: "Three (3)",
      },
      {
        questionRu: "Пять",
        translit: "Pyat'",
        options: ["Four (4)", "Five (5)", "Two (2)", "One (1)"],
        correctAnswer: "Five (5)",
      },
    ],
  },
  {
    id: 4,
    titleRu: "Знакомство и фразы",
    titleEn: "Introductions & Phrases",
    descRu: "Расскажите о себе на русском языке",
    descEn: "Introduce yourself in Russian",
    xpReward: 50,
    vocab: [
      {
        ru: "Меня зовут...",
        translit: "Menya zovut...",
        en: "My name is...",
        exampleRu: "Меня зовут Мохаммед.",
        exampleEn: "My name is Mohammed.",
      },
      {
        ru: "Как дела?",
        translit: "Kak dela?",
        en: "How are you?",
        exampleRu: "Привет! Как дела? — Хорошо!",
        exampleEn: "Hi! How are you? — Good!",
      },
      {
        ru: "Я учу русский язык",
        translit: "Ya uchu russkiy yazyk",
        en: "I am learning Russian",
        exampleRu: "Я учу русский язык каждый день.",
        exampleEn: "I learn Russian every day.",
      },
    ],
    quiz: [
      {
        questionRu: "Меня зовут...",
        translit: "Menya zovut...",
        options: [
          "Where are you from?",
          "My name is...",
          "I don't understand",
          "How much is it?",
        ],
        correctAnswer: "My name is...",
      },
      {
        questionRu: "Я учу русский язык",
        translit: "Ya uchu russkiy yazyk",
        options: [
          "I speak English",
          "I live in Russia",
          "I am learning Russian",
          "I like coffee",
        ],
        correctAnswer: "I am learning Russian",
      },
    ],
  },
  {
    id: 5,
    titleRu: "В кафе и городе",
    titleEn: "Cafe & City Essentials",
    descRu: "Полезные слова для путешествий и заказов",
    descEn: "Useful words for travel and ordering",
    xpReward: 50,
    vocab: [
      {
        ru: "Вода и кофе",
        translit: "Voda i kofe",
        en: "Water and coffee",
        exampleRu: "Воду и кофе, пожалуйста.",
        exampleEn: "Water and coffee, please.",
      },
      {
        ru: "Сколько стоит?",
        translit: "Skol'ko stoit?",
        en: "How much does it cost?",
        exampleRu: "Извините, сколько стоит этот чай?",
        exampleEn: "Excuse me, how much is this tea?",
      },
      {
        ru: "Где находится...?",
        translit: "Gde nakhoditsya...?",
        en: "Where is... located?",
        exampleRu: "Где находится метро?",
        exampleEn: "Where is the metro?",
      },
    ],
    quiz: [
      {
        questionRu: "Сколько стоит?",
        translit: "Skol'ko stoit?",
        options: [
          "What time is it?",
          "How much does it cost?",
          "Where is the exit?",
          "Can I help you?",
        ],
        correctAnswer: "How much does it cost?",
      },
      {
        questionRu: "Вода",
        translit: "Voda",
        options: ["Tea", "Bread", "Water", "Milk"],
        correctAnswer: "Water",
      },
    ],
  },
];

const STORAGE_KEY = "russian_learning_progress_v1";

export const RussianLearningPage = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [completedStages, setCompletedStages] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).completedStages || [] : [];
    } catch {
      return [];
    }
  });

  const [xp, setXp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved).xp || 0 : 0;
    } catch {
      return 0;
    }
  });

  // Demo mode state (Stage 1 only, locked progression)
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Active stage player state
  const [activeStage, setActiveStage] = useState<Stage | null>(null);
  const [mode, setMode] = useState<"study" | "quiz" | "complete">("study");
  const [vocabIndex, setVocabIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answerChecked, setAnswerChecked] = useState(false);

  const hasValidSession = () => {
    return Boolean(
      localStorage.getItem("currentUser") ||
        sessionStorage.getItem("currentUser") ||
        localStorage.getItem("russian_learning_auth")
    );
  };

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ completedStages, xp })
    );
  }, [completedStages, xp]);

  const speakRussian = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ru-RU";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const isStageUnlocked = (stageId: number, demoOverride = isDemoMode) => {
    if (stageId === 1) return true;
    if (demoOverride) return false;
    return completedStages.includes(stageId - 1);
  };

  const openStage = (stage: Stage, demoOverride = isDemoMode) => {
    if (!isStageUnlocked(stage.id, demoOverride)) return;
    setActiveStage(stage);
    setMode("study");
    setVocabIndex(0);
    setQuizIndex(0);
    setSelectedOption(null);
    setAnswerChecked(false);
  };

  useEffect(() => {
    const stageParam = searchParams.get("stage");
    const demoParam = searchParams.get("demo") === "true";

    if (demoParam) {
      setIsDemoMode(true);
    }

    if (!hasValidSession() && !demoParam) {
      navigate("/signin", { replace: true });
      return;
    }

    if (stageParam) {
      const stageId = Number(stageParam);
      const targetStage = STAGES.find((s) => s.id === stageId);
      if (
        targetStage &&
        (stageId === 1 || (!demoParam && isStageUnlocked(targetStage.id, false)))
      ) {
        openStage(targetStage, demoParam);
        setSearchParams({}, { replace: true });
      }
    }
  }, [searchParams, navigate]);

  const handleFinishStage = (stage: Stage) => {
    if (!isDemoMode) {
      if (!completedStages.includes(stage.id)) {
        setCompletedStages((prev) => [...prev, stage.id]);
        setXp((prev) => prev + stage.xpReward);
      } else {
        setXp((prev) => prev + 10);
      }
    }
    setMode("complete");
  };

  const resetAllProgress = () => {
    setCompletedStages([]);
    setXp(0);
    setActiveStage(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  // ================= ACTIVE LESSON VIEW =================
  if (activeStage) {
    const totalSteps = activeStage.vocab.length + activeStage.quiz.length;
    const currentStep =
      mode === "study"
        ? vocabIndex + 1
        : mode === "quiz"
        ? activeStage.vocab.length + quizIndex + 1
        : totalSteps;
    const progressPercent = Math.round((currentStep / totalSteps) * 100);

    return (
      <div className="min-h-screen bg-[#0D0D0D] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Top Bar with Duolingo-like Progress Bar */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveStage(null)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 transition"
              title={t("learn.backToPath")}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#3ECF8E] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <span className="text-xs font-semibold text-[#3ECF8E]">
              {progressPercent}%
            </span>
          </div>

          {/* Stage Label */}
          <div className="flex items-center justify-between text-sm text-white/60">
            <span>
              {t("learn.stage")} {activeStage.id}:{" "}
              {language === "ru" ? activeStage.titleRu : activeStage.titleEn}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#3ECF8E]/15 text-[#3ECF8E] text-xs font-medium">
              {isDemoMode
                ? language === "ru"
                  ? "Демо-режим"
                  : "Demo Mode"
                : mode === "study"
                ? t("learn.stepLearn")
                : mode === "quiz"
                ? t("learn.stepQuiz")
                : t("learn.completedBadge")}
            </span>
          </div>

          {/* STUDY MODE */}
          {mode === "study" && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/50">
                  {vocabIndex + 1} / {activeStage.vocab.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakRussian(activeStage.vocab[vocabIndex].ru)
                  }
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#3ECF8E]/15 hover:bg-[#3ECF8E]/25 text-[#3ECF8E] text-xs font-semibold transition"
                >
                  <Volume2 className="w-4 h-4" />
                  {t("learn.listen")}
                </button>
              </div>

              <div className="text-center py-6 space-y-3">
                <div className="text-3xl sm:text-4xl font-bold text-[#3ECF8E]">
                  {activeStage.vocab[vocabIndex].ru}
                </div>
                <div className="text-sm text-white/50 font-mono">
                  [{activeStage.vocab[vocabIndex].translit}]
                </div>
                <div className="text-xl font-medium text-white pt-2">
                  {activeStage.vocab[vocabIndex].en}
                </div>
              </div>

              <div className="bg-black/50 border border-white/10 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#3ECF8E]">
                    {activeStage.vocab[vocabIndex].exampleRu}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakRussian(activeStage.vocab[vocabIndex].exampleRu)
                    }
                    className="text-white/50 hover:text-[#3ECF8E] transition"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-white/70">
                  {activeStage.vocab[vocabIndex].exampleEn}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                {vocabIndex < activeStage.vocab.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setVocabIndex((i) => i + 1)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
                  >
                    {t("learn.nextWord")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setMode("quiz")}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
                  >
                    {t("learn.startQuiz")}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* QUIZ MODE */}
          {mode === "quiz" && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/50">
                  {t("learn.stepQuiz")} {quizIndex + 1} /{" "}
                  {activeStage.quiz.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    speakRussian(activeStage.quiz[quizIndex].questionRu)
                  }
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#3ECF8E]/15 hover:bg-[#3ECF8E]/25 text-[#3ECF8E] text-xs font-semibold transition"
                >
                  <Volume2 className="w-4 h-4" />
                  {t("learn.listen")}
                </button>
              </div>

              <div>
                <p className="text-sm text-white/60 mb-2">
                  {t("learn.quizPrompt")}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {activeStage.quiz[quizIndex].questionRu}
                </h2>
                <p className="text-xs text-white/50 font-mono mt-1">
                  [{activeStage.quiz[quizIndex].translit}]
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {activeStage.quiz[quizIndex].options.map((option) => {
                  const isSelected = selectedOption === option;
                  const isCorrect =
                    option === activeStage.quiz[quizIndex].correctAnswer;

                  let style =
                    "bg-white/5 border-white/15 hover:bg-white/10 text-white";
                  if (answerChecked) {
                    if (isCorrect) {
                      style =
                        "bg-[#3ECF8E]/20 border-[#3ECF8E] text-[#3ECF8E] font-semibold";
                    } else if (isSelected && !isCorrect) {
                      style =
                        "bg-red-500/20 border-red-500 text-red-400 font-semibold";
                    } else {
                      style = "bg-white/5 border-white/10 text-white/40";
                    }
                  } else if (isSelected) {
                    style =
                      "bg-[#3ECF8E]/15 border-[#3ECF8E] text-white font-semibold";
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={answerChecked}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full text-left px-5 py-3.5 rounded-xl border transition ${style}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {answerChecked && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    selectedOption ===
                    activeStage.quiz[quizIndex].correctAnswer
                      ? "bg-[#3ECF8E]/15 text-[#3ECF8E] border border-[#3ECF8E]/30"
                      : "bg-red-500/15 text-red-400 border border-red-500/30"
                  }`}
                >
                  {selectedOption ===
                  activeStage.quiz[quizIndex].correctAnswer
                    ? t("learn.correct")
                    : `${t("learn.wrong")} ${
                        activeStage.quiz[quizIndex].correctAnswer
                      }`}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                {!answerChecked ? (
                  <button
                    type="button"
                    disabled={!selectedOption}
                    onClick={() => setAnswerChecked(true)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] disabled:opacity-40 text-white font-semibold transition"
                  >
                    {t("learn.checkAnswer")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (quizIndex < activeStage.quiz.length - 1) {
                        setQuizIndex((q) => q + 1);
                        setSelectedOption(null);
                        setAnswerChecked(false);
                      } else {
                        handleFinishStage(activeStage);
                      }
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
                  >
                    {t("learn.continue")}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* COMPLETE MODE */}
          {mode === "complete" && (
            <div className="bg-white/5 border border-[#3ECF8E]/40 rounded-2xl p-10 text-center space-y-5 shadow-xl">
              <div className="w-16 h-16 rounded-full bg-[#3ECF8E]/20 text-[#3ECF8E] flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-white">
                {t("learn.stageCompleteTitle")}
              </h2>
              <p className="text-white/70 max-w-md mx-auto">
                {isDemoMode
                  ? language === "ru"
                    ? "Вы прошли демо-этап! Создайте аккаунт, чтобы открыть этапы 2–5 и сохранить прогресс."
                    : "You finished the Demo stage! Create an account to unlock Stages 2–5 and save your progress."
                  : t("learn.stageCompleteDesc")}
              </p>

              {isDemoMode ? (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate("/signup")}
                    className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
                  >
                    {language === "ru" ? "Создать аккаунт" : "Create Account"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStage(null)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white text-sm font-semibold transition"
                  >
                    {t("learn.backToPath")}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveStage(null)}
                  className="px-8 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
                >
                  {t("learn.backToPath")}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= DUOLINGO STAGE PATH VIEW =================
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Header & Gamification Stats */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3ECF8E]/15 text-[#3ECF8E] text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isDemoMode
                  ? language === "ru"
                    ? "Демо-режим (Этап 1)"
                    : "Demo Mode (Stage 1)"
                  : t("learn.badge")}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              {t("learn.title")}
            </h1>
            <p className="text-white/65 text-sm mt-1.5">{t("learn.subtitle")}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <Zap className="w-4 h-4 text-yellow-400" />
              <div>
                <div className="text-xs text-white/50">{t("learn.xp")}</div>
                <div className="text-sm font-bold text-white">{xp} XP</div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <Flame className="w-4 h-4 text-orange-400" />
              <div>
                <div className="text-xs text-white/50">{t("learn.streak")}</div>
                <div className="text-sm font-bold text-white">
                  {completedStages.length > 0 ? 1 : 0}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <Trophy className="w-4 h-4 text-[#3ECF8E]" />
              <div>
                <div className="text-xs text-white/50">
                  {t("learn.completedStages")}
                </div>
                <div className="text-sm font-bold text-white">
                  {completedStages.length} / {STAGES.length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Winding Path (Duolingo Style) */}
        <div className="relative max-w-xl mx-auto py-4">
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 sm:left-1/2 top-8 bottom-8 w-1 bg-white/10 -translate-x-1/2 rounded-full" />

          <div className="space-y-8 relative">
            {STAGES.map((stage, idx) => {
              const unlocked = isStageUnlocked(stage.id);
              const completed = !isDemoMode && completedStages.includes(stage.id);
              const isCurrent = unlocked && !completed;
              const alignRight = idx % 2 === 1;

              return (
                <div
                  key={stage.id}
                  className={`relative flex items-center gap-5 sm:gap-8 ${
                    alignRight ? "sm:flex-row-reverse" : "sm:flex-row"
                  }`}
                >
                  {/* Circular Stage Node */}
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => openStage(stage)}
                    className={`relative z-10 w-16 h-16 shrink-0 rounded-full flex items-center justify-center border-4 transition-all duration-200 ${
                      completed
                        ? "bg-[#3ECF8E] border-[#00684A] text-white shadow-lg shadow-[#3ECF8E]/25 hover:scale-105"
                        : isCurrent
                        ? "bg-[#3ECF8E] border-white text-white shadow-xl shadow-[#3ECF8E]/40 scale-105 animate-pulse"
                        : "bg-[#1A1A1A] border-white/15 text-white/35 cursor-not-allowed"
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="w-7 h-7" />
                    ) : unlocked ? (
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    ) : (
                      <Lock className="w-6 h-6" />
                    )}
                  </button>

                  {/* Stage Card */}
                  <div
                    onClick={() => unlocked && openStage(stage)}
                    className={`flex-1 rounded-2xl p-5 border transition-all ${
                      unlocked
                        ? "bg-white/5 border-white/15 hover:border-[#3ECF8E]/60 hover:bg-white/[0.08] cursor-pointer"
                        : "bg-white/[0.02] border-white/5 opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#3ECF8E]">
                        {t("learn.stage")} {stage.id} • +{stage.xpReward} XP
                      </span>
                      {completed && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#3ECF8E]/15 text-[#3ECF8E] font-medium">
                          {t("learn.completedBadge")}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {language === "ru" ? stage.titleRu : stage.titleEn}
                    </h3>
                    <p className="text-sm text-white/65 mt-1">
                      {language === "ru" ? stage.descRu : stage.descEn}
                    </p>

                    <div className="mt-4">
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3ECF8E]">
                          <Play className="w-3.5 h-3.5 fill-current" />
                          {completed
                            ? t("learn.reviewStage")
                            : t("learn.startStage")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
                          <Lock className="w-3.5 h-3.5" />
                          {isDemoMode
                            ? language === "ru"
                              ? "Доступно после регистрации"
                              : "Sign up to unlock"
                            : t("learn.locked")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reset Progress Footer */}
        {!isDemoMode && completedStages.length > 0 && (
          <div className="text-center pt-4">
            <button
              type="button"
              onClick={resetAllProgress}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 text-xs text-white/60 hover:text-white hover:bg-white/5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t("learn.reset")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RussianLearningPage;
