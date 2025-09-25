import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import "aos/dist/aos.css";
import {
  ArrowRight,
  Zap,
  Shield,
  Users,
  Database,
  Code,
  Rocket,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const HomePage = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: t("home.features.speed.title"),
      description: t("home.features.speed.desc"),
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: t("home.features.security.title"),
      description: t("home.features.security.desc"),
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: t("home.features.database.title"),
      description: t("home.features.database.desc"),
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: t("home.features.development.title"),
      description: t("home.features.development.desc"),
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t("home.features.team.title"),
      description: t("home.features.team.desc"),
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: t("home.features.production.title"),
      description: t("home.features.production.desc"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto animate-fadeInUp">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {t("home.hero.title")
                .split(" ")
                .map((word, index) => {
                  const isHighlighted =
                    word.includes("выходные") ||
                    word.includes("миллионов") ||
                    word.includes("weekend") ||
                    word.includes("millions");
                  return isHighlighted ? (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-[#3ECF8E] to-[#00684A] bg-clip-text text-transparent"
                    >
                      {word}{" "}
                    </span>
                  ) : (
                    <span key={index}>{word} </span>
                  );
                })}
            </h1>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t("home.hero.subtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold px-8 py-4 text-lg group transition-all duration-200"
                >
                  {t("home.hero.cta.primary")}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/5 font-semibold px-8 py-4 text-lg transition-all duration-200"
              >
                {t("home.hero.cta.secondary")}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Background Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-animation opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t("home.features.title")}
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {t("home.features.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="text-[#3ECF8E] mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">10M+</div>
              <p className="text-white/70">{t("home.stats.users")}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">
                99.9%
              </div>
              <p className="text-white/70">{t("home.stats.uptime")}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">
                500K+
              </div>
              <p className="text-white/70">{t("home.stats.projects")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {t("home.cta.title")}
          </h2>
          <p className="text-xl text-white/70 mb-10">
            {t("home.cta.subtitle")}
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold px-12 py-4 text-lg group transition-all duration-200"
            >
              {t("home.cta.button")}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
