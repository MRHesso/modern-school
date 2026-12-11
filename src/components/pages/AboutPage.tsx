import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  BookOpen,
  Volume2,
  Award,
  Sparkles,
  ArrowRight,
  Play,
  Target,
  Layers,
} from "lucide-react";

export const AboutPage = () => {
  const { language } = useLanguage();

  const pillars = [
    {
      icon: Layers,
      title:
        language === "ru"
          ? "Поэтапная методика"
          : "Step-by-Step Progression",
      desc:
        language === "ru"
          ? "Каждый модуль опирается на предыдущий — от базовой кириллицы до живых фраз в городе и кафе."
          : "Each stage builds on the previous one — from Cyrillic basics to everyday phrases in cafes and streets.",
    },
    {
      icon: Volume2,
      title:
        language === "ru"
          ? "Слух и произношение"
          : "Listening & Pronunciation",
      desc:
        language === "ru"
          ? "Встроенная озвучка на русском языке помогает с первых минут привыкать к звучанию слов и примеров."
          : "Built-in Russian audio lets you hear words and example sentences right away.",
    },
    {
      icon: Target,
      title:
        language === "ru"
          ? "Практика через мини-тесты"
          : "Active Recall Quizzes",
      desc:
        language === "ru"
          ? "Короткие проверки после изучения карточек закрепляют смысл и помогают уверенно двигаться дальше."
          : "Short checks right after studying cards reinforce meaning before unlocking the next stage.",
    },
    {
      icon: Award,
      title:
        language === "ru"
          ? "Мотивация и XP"
          : "XP & Clear Milestones",
      desc:
        language === "ru"
          ? "Зарабатывайте XP за прохождение этапов и следите за прогрессом в удобном темпе."
          : "Earn XP for completing stages and track your progress at your own pace.",
    },
  ];

  const stats = [
    {
      value: "5",
      label: language === "ru" ? "Интерактивных этапов" : "Learning Stages",
    },
    {
      value: "17+",
      label: language === "ru" ? "Слов и фраз с примерами" : "Words & Phrases",
    },
    {
      value: "RU / EN",
      label: language === "ru" ? "Два языка интерфейса" : "Interface Languages",
    },
    {
      value: "100%",
      label: language === "ru" ? "Практический фокус" : "Hands-On Practice",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pt-16">
      {/* Header Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3ECF8E]/15 border border-[#3ECF8E]/30 text-[#3ECF8E] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === "ru" ? "О платформе" : "About the Platform"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {language === "ru" ? (
              <>
                Простой и понятный путь к{" "}
                <span className="text-[#3ECF8E]">русскому языку</span>
              </>
            ) : (
              <>
                A clear, structured path to{" "}
                <span className="text-[#3ECF8E]">Russian</span>
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            {language === "ru"
              ? "Мы создали интерактивное пространство для изучения русского языка без перегруженных правил — с фокусом на буквы, полезные слова, озвучку и быструю проверку знаний."
              : "We built an interactive space to learn Russian without heavy textbook clutter — focusing on letters, practical vocabulary, audio pronunciation, and quick checks."}
          </p>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[#3ECF8E] text-sm font-semibold">
              <BookOpen className="w-4 h-4" />
              <span>
                {language === "ru" ? "Наш подход" : "Our Approach"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {language === "ru"
                ? "Учитесь в коротких сессиях каждый день"
                : "Learn in focused, bite-sized sessions"}
            </h2>
            <p className="text-white/70 leading-relaxed text-sm sm:text-base">
              {language === "ru"
                ? "Вместо долгих и сложных уроков курс разделён на последовательные этапы. Вы изучаете карточки с транслитерацией и примерами, слушаете произношение и проходите мини-тест, чтобы открыть следующий шаг."
                : "Instead of overwhelming lessons, the course is divided into sequential stages. Study cards with transliteration and examples, listen to pronunciation, and pass a short quiz to unlock the next stage."}
            </p>
            <p className="text-white/70 leading-relaxed text-sm sm:text-base">
              {language === "ru"
                ? "Переключайтесь между русским и английским интерфейсом в любое время и продолжайте с того места, где остановились."
                : "Switch between Russian and English anytime and pick up right where you left off."}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#3ECF8E]">
              {language === "ru" ? "Как устроен этап" : "Stage Flow"}
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#3ECF8E]/20 text-[#3ECF8E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <div className="font-semibold text-white">
                    {language === "ru"
                      ? "Изучение карточек и озвучки"
                      : "Study Cards & Audio"}
                  </div>
                  <div className="text-xs text-white/65 mt-0.5">
                    {language === "ru"
                      ? "Слово, транслитерация, перевод и живой пример."
                      : "Russian phrase, transliteration, meaning, and example."}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#3ECF8E]/20 text-[#3ECF8E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <div className="font-semibold text-white">
                    {language === "ru"
                      ? "Мини-тест на закрепление"
                      : "Interactive Quiz Check"}
                  </div>
                  <div className="text-xs text-white/65 mt-0.5">
                    {language === "ru"
                      ? "Выберите правильный перевод и проверьте себя."
                      : "Pick the right translation with instant feedback."}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-[#3ECF8E]/20 text-[#3ECF8E] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <div className="font-semibold text-white">
                    {language === "ru"
                      ? "Бонус XP и новый этап"
                      : "XP Reward & Next Stage"}
                  </div>
                  <div className="text-xs text-white/65 mt-0.5">
                    {language === "ru"
                      ? "Получите +50 XP и откройте следующую тему."
                      : "Earn +50 XP and unlock the next topic on your path."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-center">
            {language === "ru"
              ? "Что лежит в основе курса"
              : "Core Learning Pillars"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3ECF8E]/15 text-[#3ECF8E] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base">{item.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((st, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/[0.03] border border-white/10"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-[#3ECF8E]">
                {st.value}
              </div>
              <div className="text-xs sm:text-sm text-white/65 mt-1">
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white/[0.04] border border-white/10 p-8 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            {language === "ru"
              ? "Готовы начать с первого этапа?"
              : "Ready to jump into Stage 1?"}
          </h2>
          <p className="text-white/70 max-w-xl mx-auto text-sm sm:text-base">
            {language === "ru"
              ? "Откройте первый урок напрямую или перейдите к полной карте этапов."
              : "Launch Stage 1 directly or view the full interactive learning path."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/learn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
            >
              <span>
                {language === "ru" ? "Открыть карту этапов" : "Open Learning Path"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/learn?stage=1"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition"
            >
              <Play className="w-4 h-4 text-[#3ECF8E] fill-current" />
              <span>
                {language === "ru" ? "Демо: Этап 1" : "Demo: Stage 1"}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
