import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowRight, Eye, EyeOff, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type FormData = {
  name: string;
  email: string;
  password: string;
  terms: boolean;
};

type StoredUser = {
  name: string;
  email: string;
  password: string;
};

export const SignUpPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [signupError, setSignupError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();
  const password = watch("password", "");

  const onSubmit = (data: FormData) => {
    setSignupError(null);

    const normalizedEmail = data.email.trim().toLowerCase();
    const rawUsers = localStorage.getItem("registeredUsers");
    const users: StoredUser[] = rawUsers ? JSON.parse(rawUsers) : [];

    const alreadyExists = users.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (alreadyExists) {
      setSignupError("Этот email уже зарегистрирован");
      return;
    }

    const newUser: StoredUser = {
      name: data.name.trim(),
      email: data.email.trim(),
      password: data.password,
    };

    localStorage.setItem(
      "registeredUsers",
      JSON.stringify([...users, newUser])
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        name: newUser.name,
        email: newUser.email,
        remember: true,
      })
    );

    navigate("/learn");
  };

  const passwordRequirements = [
    { label: t("signup.password.min"), met: password.length >= 8 },
    { label: t("signup.password.upper"), met: /[A-Z]/.test(password) },
    { label: t("signup.password.number"), met: /[0-9]/.test(password) },
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-8">
            <img
              className="w-auto h-[100px]"
              src="/src/images/ai-solution.png"
              alt="AI Solution"
            />
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">
            {t("signup.title")}
          </h1>
          <p className="text-white/70">{t("signup.subtitle")}</p>
        </div>

        <Card className="bg-white/5 border-white/10 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {signupError && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                {signupError}
              </div>
            )}

            {/* الاسم */}
            <div>
              <Label htmlFor="name" className="text-white text-sm font-medium">
                {t("signup.name")}
              </Label>
              <Input
                id="name"
                {...register("name", { required: "Name is required" })}
                className="mt-2 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-[#3ECF8E]"
                placeholder={t("signup.name")}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* البريد الإلكتروني */}
            <div>
              <Label htmlFor="email" className="text-white text-sm font-medium">
                {t("signup.email")}
              </Label>
              <Input
                id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email",
                  },
                })}
                className="mt-2 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-[#3ECF8E]"
                placeholder={t("signup.email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label
                htmlFor="password"
                className="text-white text-sm font-medium"
              >
                {t("signup.password")}
              </Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                  })}
                  className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-[#3ECF8E] pr-10"
                  placeholder={t("signup.password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/50 hover:text-white/80"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}

              {password && (
                <div className="mt-3 space-y-2">
                  {passwordRequirements.map((req, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          req.met ? "bg-[#3ECF8E]" : "bg-white/20"
                        }`}
                      >
                        {req.met && <Check size={10} className="text-white" />}
                      </div>
                      <span
                        className={`text-xs ${
                          req.met ? "text-white/80" : "text-white/50"
                        }`}
                      >
                        {req.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-start">
              <input
                id="terms"
                type="checkbox"
                {...register("terms", { required: "You must accept terms" })}
                className="h-4 w-4 text-[#3ECF8E] focus:ring-[#3ECF8E] bg-white/10 border-white/20 rounded mt-1"
              />
              <label
                htmlFor="terms"
                className="ml-2 block text-sm text-white/70 leading-5"
              >
                {t("signup.terms")}{" "}
                <a href="#" className="text-[#3ECF8E] hover:underline">
                  {t("signup.terms.link")}
                </a>{" "}
                {t("common.and")}{" "}
                <a href="#" className="text-[#3ECF8E] hover:underline">
                  {t("signup.privacy.link")}
                </a>
              </label>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold py-3 group transition-all duration-200"
            >
              {t("signup.button")}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">
              {t("signup.signin")}{" "}
              <Link
                to="/signin"
                className="text-[#3ECF8E] hover:text-[#00684A] font-medium transition-colors duration-200"
              >
                {t("signup.signin.link")}
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};
