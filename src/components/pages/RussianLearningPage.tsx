import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, CheckCircle2, RotateCcw } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type LessonItem = {
  id: number;
  ru: string;
  translit: string;
  en: string;
  exampleRu: string;
  exampleEn: string;
};

const LESSONS: LessonItem[] = [
  {
    id: 1,
    ru: "Привет",
    translit: "Privet",
    en: "Hello / Hi",
    exampleRu: "Привет! Как дела?",
    exampleEn: "Hi! How are you?",
  },
  {
    id: 2,
    ru: "Спасибо",
    translit: "Spasibo",
    en: "Thank you",
    exampleRu: "Большое спасибо за помощь.",
    exampleEn: "Thank you very much for your help.",
  },
  {
    id: 3,
    ru: "Пожалуйста",
    translit: "Pozhaluysta",
    en: "Please / You're welcome",
    exampleRu: "Пожалуйста, помогите мне.",
    exampleEn: "Please help me.",
  },
  {
    id: 4,
    ru: "Я учу русский язык",
    translit: "Ya uchu russkiy yazyk",
    en: "I am learning Russian",
    exampleRu: "Каждый день я учу русский язык.",
    exampleEn: "Every day I learn the Russian language.",
  },
];

export const RussianLearningPage = () => {
  const { t } = useLanguage();
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentLesson = LESSONS[currentIndex];
  const isCompleted = completedIds.includes(currentLesson.id);

  const toggleComplete = (id: number) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#3ECF8E] text-sm font-medium mb-2">
              <BookOpen className="w-4 h-4" />
              <span>{t("learn.badge")}</span>
            </div>
            <h1 className="text-3xl font-bold">{t("learn.title")}</h1>
            <p className="text-white/70 text-sm mt-1">
              {t("learn.progress")} {completedIds.length} {t("learn.of")}{" "}
              {LESSONS.length}
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => {
              setCompletedIds([]);
              setCurrentIndex(0);
            }}
            className="border-white/20 text-white hover:bg-white/10 w-fit"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            {t("learn.reset")}
          </Button>
        </div>

        <Card className="bg-white/5 border-white/10 p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>
              {t("learn.card")} {currentIndex + 1} / {LESSONS.length}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-[#3ECF8E]">
                <CheckCircle2 className="w-4 h-4" />
                {t("learn.saved")}
              </span>
            )}
          </div>

          <div className="text-center space-y-2 py-4">
            <div className="text-4xl font-bold text-[#3ECF8E]">
              {currentLesson.ru}
            </div>
            <div className="text-sm text-white/60">
              [{currentLesson.translit}]
            </div>
            <div className="text-xl font-medium text-white pt-2">
              {currentLesson.en}
            </div>
          </div>

          <div className="bg-black/40 border border-white/10 rounded-xl p-4 space-y-1">
            <div className="text-sm text-[#3ECF8E] font-medium">
              {currentLesson.exampleRu}
            </div>
            <div className="text-sm text-white/75">
              {currentLesson.exampleEn}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button
              onClick={() => toggleComplete(currentLesson.id)}
              className="bg-[#3ECF8E] hover:bg-[#00684A] text-white"
            >
              {isCompleted ? t("learn.unmarkDone") : t("learn.markDone")}
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {t("learn.prev")}
              </Button>
              <Button
                variant="outline"
                disabled={currentIndex === LESSONS.length - 1}
                onClick={() =>
                  setCurrentIndex((i) => Math.min(LESSONS.length - 1, i + 1))
                }
                className="border-white/20 text-white hover:bg-white/10"
              >
                {t("learn.next")}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
