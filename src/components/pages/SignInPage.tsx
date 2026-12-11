import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type FormData = {
  email: string;
  password: string;
  remember: boolean;
};

export const SignInPage = () => {
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Sign in:", data);
  };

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
            {t("signin.title")}
          </h1>
          <p className="text-white/70">{t("signin.subtitle")}</p>
        </div>

        <Card className="bg-white/5 border-white/10 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-white text-sm font-medium">
                {t("signin.email")}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="ваш@email.com"
                {...register("email", { required: "Email is required" })}
                className="mt-2 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-[#3ECF8E]"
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
                {t("signin.password")}
              </Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t("signin.password")}
                  {...register("password", {
                    required: "Password is required",
                  })}
                  className="bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-[#3ECF8E] pr-10"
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
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  {...register("remember")}
                  className="h-4 w-4 text-[#3ECF8E] focus:ring-[#3ECF8E] bg-white/10 border-white/20 rounded"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 block text-sm text-white/70"
                >
                  {t("signin.remember")}
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-sm text-[#3ECF8E] hover:text-[#00684A] transition-colors duration-200"
              >
                {t("signin.forgot")}
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-[#3ECF8E] hover:bg-[#00684A] text-white font-semibold py-3 group transition-all duration-200"
            >
              {t("signin.button")}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/70 text-sm">
              {t("signin.signup")}{" "}
              <Link
                to="/signup"
                className="text-[#3ECF8E] hover:text-[#00684A] font-medium transition-colors duration-200"
              >
                {t("signin.signup.link")}
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-white/50 text-xs">
            {t("signin.terms")}{" "}
            <a href="#" className="text-[#3ECF8E] hover:underline">
              {t("signin.terms.link")}
            </a>{" "}
            {t("common.and")}{" "}
            <a href="#" className="text-[#3ECF8E] hover:underline">
              {t("signin.privacy.link")}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
