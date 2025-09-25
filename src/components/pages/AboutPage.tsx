import React from 'react';
import { Card } from '@/components/ui/card';
import { Users, Target, Award, Heart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const AboutPage = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: t('about.values.team.title'),
      description: t('about.values.team.desc')
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.desc')
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: t('about.values.quality.title'),
      description: t('about.values.quality.desc')
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: t('about.values.community.title'),
      description: t('about.values.community.desc')
    }
  ];

  const team = [
    {
      name: "Анна Иванова",
      role: "CEO & Основатель",
      bio: "15+ лет в разработке ПО. Ранее работала в Google и Microsoft."
    },
    {
      name: "Дмитрий Петров",
      role: "CTO",
      bio: "Архитектор масштабируемых систем. Эксперт по базам данных и DevOps."
    },
    {
      name: "Мария Сидорова",
      role: "VP Engineering",
      bio: "Специалист по пользовательскому опыту и frontend-разработке."
    },
    {
      name: "Алексей Козлов",
      role: "Head of Product",
      bio: "Продуктовый стратег с опытом запуска B2B платформ."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] pt-24">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-white/70 leading-relaxed">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-[#3ECF8E]/10 to-[#00684A]/10 rounded-2xl p-8 md:p-12 border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-6">{t('about.mission.title')}</h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              {t('about.mission.text1')}
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              {t('about.mission.text2')}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">{t('about.values.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-white/5 border-white/10 p-6 hover:bg-white/10 transition-all duration-300 group">
                <div className="text-[#3ECF8E] mb-4 group-hover:scale-110 transition-transform duration-200">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-white/70 leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">{t('about.team.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="bg-white/5 border-white/10 p-6 text-center hover:bg-white/10 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-[#3ECF8E] to-[#00684A] rounded-full mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-[#3ECF8E] text-sm font-medium mb-3">{member.role}</p>
                <p className="text-white/70 text-sm leading-relaxed">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">{t('about.stats.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">100K+</div>
              <p className="text-white/70">{t('about.stats.developers')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">500K+</div>
              <p className="text-white/70">{t('about.stats.projects')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">50+</div>
              <p className="text-white/70">{t('about.stats.countries')}</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#3ECF8E] mb-2">24/7</div>
              <p className="text-white/70">{t('about.stats.support')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};