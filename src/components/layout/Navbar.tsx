import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Globe, LogOut } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AUTH_KEY = "russian_learning_auth";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();

  const checkAuth = () => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) {
        setIsLoggedIn(false);
        return;
      }
      const parsed = JSON.parse(raw);
      setIsLoggedIn(Boolean(parsed?.isLoggedIn));
    } catch {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);
    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
    setIsOpen(false);
    window.dispatchEvent(new Event("auth-change"));
    navigate("/signin", { replace: true });
  };

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    ...(isLoggedIn
      ? [{ href: "/learn", label: language === "ru" ? "Обучение" : "Learn" }]
      : []),
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              className="w-auto h-[100px]"
              src="/src/images/ai-solution.png"
              alt="AI Solution"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.href)
                    ? "text-[#3ECF8E]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() =>
                  setIsLanguageDropdownOpen(!isLanguageDropdownOpen)
                }
                className="flex items-center space-x-1 text-white/80 hover:text-white transition-colors duration-200"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium uppercase">
                  {language}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {isLanguageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-lg py-2">
                  <button
                    onClick={() => {
                      setLanguage("ru");
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 ${
                      language === "ru"
                        ? "text-[#3ECF8E] bg-white/5"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("en");
                      setIsLanguageDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 ${
                      language === "en"
                        ? "text-[#3ECF8E] bg-white/5"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* Auth Area: Logged In vs Logged Out */}
            {isLoggedIn ? (
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 font-medium transition-all duration-200 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>{language === "ru" ? "Выйти" : "Log Out"}</span>
              </Button>
            ) : (
              <>
                {/* Auth Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center space-x-1 text-white/80 hover:text-white transition-colors duration-200"
                  >
                    <span className="text-sm font-medium">
                      {t("nav.account")}
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-lg py-2">
                      <Link
                        to="/signin"
                        className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        {t("nav.signin")}
                      </Link>
                      <Link
                        to="/signup"
                        className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        {t("nav.signup")}
                      </Link>
                    </div>
                  )}
                </div>

                <Link to="/signup">
                  <Button className="bg-[#3ECF8E] hover:bg-[#00684A] text-white font-medium transition-all duration-200">
                    {t("nav.start")}
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-[#0D0D0D] border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive(link.href)
                      ? "text-[#3ECF8E] bg-white/5"
                      : "text-white/80 hover:text-white hover:bg-white/5"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-white/10 pt-4 mt-4">
                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-red-500/10 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{language === "ru" ? "Выйти" : "Log Out"}</span>
                  </button>
                ) : (
                  <>
                    <Link
                      to="/signin"
                      className="block px-3 py-2 rounded-md text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200"
                      onClick={() => setIsOpen(false)}
                    >
                      {t("nav.signin")}
                    </Link>
                    <Link
                      to="/signup"
                      className="block px-3 py-2 rounded-md text-base font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors duration-200"
                      onClick={() => setIsOpen(false)}
                    >
                      {t("nav.signup")}
                    </Link>
                  </>
                )}

                <div className="border-t border-white/10 pt-4 mt-4">
                  <div className="px-3 py-2 text-sm text-white/60">
                    Language
                  </div>
                  <button
                    onClick={() => {
                      setLanguage("ru");
                      setIsOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      language === "ru"
                        ? "text-[#3ECF8E] bg-white/5"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => {
                      setLanguage("en");
                      setIsOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      language === "en"
                        ? "text-[#3ECF8E] bg-white/5"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
