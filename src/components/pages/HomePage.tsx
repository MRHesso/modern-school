import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  ArrowRight,
  BookOpen,
  Volume2,
  Layers,
  Award,
  Sparkles,
  CheckCircle2,
  Play,
} from "lucide-react";

export const HomePage = () => {
  const { t, language } = useLanguage();

  const features = [
    {
      icon: Layers,
      title: t("home.features.stages.title"),
      desc: t("home.features.stages.desc"),
    },
    {
      icon: Volume2,
      title: t("home.features.audio.title"),
      desc: t("home.features.audio.desc"),
    },
    {
      icon: BookOpen,
      title: t("home.features.alphabet.title"),
      desc: t("home.features.alphabet.desc"),
    },
    {
      icon: CheckCircle2,
      title: t("home.features.quizzes.title"),
      desc: t("home.features.quizzes.desc"),
    },
    {
      icon: Award,
      title: t("home.features.xp.title"),
      desc: t("home.features.xp.desc"),
    },
    {
      icon: Sparkles,
      title: t("home.features.daily.title"),
      desc: t("home.features.daily.desc"),
    },
  ];

  const previewStages = [
    { id: 1, num: "01", ru: "Алфавит и звуки", en: "Cyrillic Alphabet" },
    { id: 2, num: "02", ru: "Приветствия", en: "Greetings" },
    { id: 3, num: "03", ru: "Числа 1–5", en: "Numbers 1–5" },
    { id: 4, num: "04", ru: "Знакомство", en: "Introductions" },
    { id: 5, num: "05", ru: "В кафе и городе", en: "Cafe & City" },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3ECF8E]/15 border border-[#3ECF8E]/30 text-[#3ECF8E] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("home.badge")}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            {language === "ru" ? (
              <>
                Изучай <span className="text-[#3ECF8E]">русский язык</span> шаг за
                шагом
              </>
            ) : (
              <>
                Learn <span className="text-[#3ECF8E]">Russian</span> step by step
              </>
            )}
          </h1>

          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            {t("home.hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition-all"
            >
              <span>
                {language === "ru" ? "Создать аккаунт" : "Create Account"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/learn?stage=1&demo=true"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold transition-all"
            >
              <Play className="w-4 h-4 text-[#3ECF8E] fill-current" />
              <span>{language === "ru" ? "Демо" : "Demo"}</span>
            </Link>
          </div>

          {/* Quick Preview Strip of the 5 Stages */}
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-4xl mx-auto text-left">
            {previewStages.map((st) => (
              <Link
                key={st.num}
                to={st.id === 1 ? "/learn?stage=1&demo=true" : "/signup"}
                className="p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#3ECF8E]/50 transition"
              >
                <div className="text-xs font-mono text-[#3ECF8E] mb-1">
                  #{st.num}
                </div>
                <div className="text-sm font-semibold text-white truncate">
                  {language === "ru" ? st.ru : st.en}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold">
              {t("home.features.title")}
            </h2>
            <p className="text-white/65">{t("home.features.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#3ECF8E]/40 transition space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3ECF8E]/15 text-[#3ECF8E] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-2xl bg-white/[0.04] border border-white/10 p-10 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold">
            {t("home.cta.title")}
          </h2>
          <p className="text-white/70 max-w-xl mx-auto">
            {t("home.cta.subtitle")}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold transition"
            >
              <span>
                {language === "ru" ? "Создать аккаунт" : "Create Account"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
