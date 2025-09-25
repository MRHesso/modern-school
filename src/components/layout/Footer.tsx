import React from "react";
import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: t("footer.product"),
      links: [
        { label: t("nav.home"), href: "/" },
        { label: t("nav.about"), href: "/about" },
        { label: t("footer.docs"), href: "#" },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("footer.blog"), href: "#" },
        { label: t("footer.careers"), href: "#" },
        { label: t("footer.contact"), href: "#" },
      ],
    },
    {
      title: t("footer.support"),
      links: [
        { label: t("footer.help"), href: "#" },
        { label: t("footer.status"), href: "#" },
        { label: t("footer.community"), href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex space-x-2">
              <img
                className="w-auto h-[100px]"
                src="/src/images/ai-solution.png"
              />
            </Link>
            <p className="text-[#6B7280] text-sm max-w-md leading-6">
              {t("footer.description")}
            </p>
            <div className="flex space-x-4 mt-6">
              <a
                href="#"
                className="text-[#6B7280] hover:text-[#3ECF8E] transition-colors duration-200"
              ></a>
              <a
                href="#"
                className="text-[#6B7280] hover:text-[#3ECF8E] transition-colors duration-200"
              ></a>
              <a
                href="#"
                className="text-[#6B7280] hover:text-[#3ECF8E] transition-colors duration-200"
              ></a>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold text-sm mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-[#6B7280] text-sm hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-[#6B7280] text-sm">
              © {currentYear} Platform. {t("footer.copyright")}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-[#6B7280] text-sm hover:text-white transition-colors duration-200"
              >
                {t("footer.privacy")}
              </a>
              <a
                href="#"
                className="text-[#6B7280] text-sm hover:text-white transition-colors duration-200"
              >
                {t("footer.terms")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
