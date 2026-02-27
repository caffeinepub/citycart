import {
  Bike,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import {
  useSubmitInvestorLead,
  useSubmitRegistration,
} from "../hooks/useQueries";

// ── Countdown Timer ──────────────────────────────────────────────────────────
function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const tick = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <motion.div
      key={value}
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex flex-col items-center"
    >
      <div className="w-20 h-20 md:w-24 md:h-24 gradient-orange rounded-2xl flex items-center justify-center shadow-lg">
        <span className="text-3xl md:text-4xl font-bold text-white font-sora">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-sm font-medium text-white/70 uppercase tracking-widest font-jakarta">
        {label}
      </span>
    </motion.div>
  );
}

// ── Feature Check Item ────────────────────────────────────────────────────────
function CheckItem({ text, green = false }: { text: string; green?: boolean }) {
  return (
    <li className="flex items-start gap-2">
      <CheckCircle2
        className={`mt-0.5 shrink-0 h-5 w-5 ${green ? "text-brand-green" : "text-brand-orange"}`}
      />
      <span className="text-sm text-foreground/80 font-jakarta">{text}</span>
    </li>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Launch", href: "#launch" },
    { label: "Register", href: "#register" },
    { label: "Invest", href: "#invest" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/assets/generated/citycart-logo-transparent.dim_400x120.png"
              alt="CityCart logo"
              className="h-10 md:h-12 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span
              className={`text-xl font-bold font-sora hidden ${!scrolled ? "text-white" : ""}`}
            >
              CityCart
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium font-jakarta transition-colors hover:text-brand-orange ${
                  scrolled ? "text-foreground/80" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#register"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white gradient-orange shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 font-sora"
            >
              Register Now
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden p-2 rounded-lg ${scrolled ? "text-foreground" : "text-white"}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white shadow-xl border-t border-border"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-4 rounded-lg text-sm font-medium font-jakarta text-foreground/80 hover:bg-brand-cream hover:text-brand-orange transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("register")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-2 py-3 px-4 rounded-full text-center text-sm font-semibold text-white gradient-orange"
              >
                Register Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1200x500.jpg')",
        }}
        role="img"
        aria-label="Bangalore cityscape background"
      />
      {/* Overlay */}
      <div className="absolute inset-0 gradient-hero" />
      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 80V40C240 0 480 20 720 30C960 40 1200 10 1440 40V80H0Z"
            fill="oklch(0.985 0.005 95)"
          />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-7xl pt-24 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
          >
            <Zap className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            <span className="text-sm font-semibold text-white font-jakarta tracking-wide">
              Delivering Local. Digitally.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 font-sora"
          >
            Bangalore&apos;s Next{" "}
            <span className="text-brand-orange">Hyperlocal Delivery</span>{" "}
            Platform Is Launching Soon.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="text-lg md:text-xl text-white/85 mb-10 leading-relaxed font-jakarta max-w-2xl"
          >
            CityCart connects local shops, customers, and delivery partners in
            one powerful digital ecosystem — starting with Whitefield.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#register"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-bold text-white gradient-orange shadow-2xl hover:-translate-y-1 transition-all font-sora"
            >
              Register for Early Access
            </a>
            <a
              href="#invest"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-bold text-white bg-white/15 backdrop-blur-sm border border-white/30 hover:bg-white/25 hover:-translate-y-1 transition-all font-sora"
            >
              Become an Early Investor
            </a>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex items-center gap-2 text-white/50"
            aria-hidden="true"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
            <span className="text-sm font-jakarta">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Social Proof Banner ───────────────────────────────────────────────────────
function SocialProofBanner() {
  const items = [
    "50 Shops Onboarding in Progress",
    "Launching in Whitefield, Bangalore",
    "Early Access Open Now",
    "Join 500+ Early Supporters",
    "Hyperlocal. Fast. Trusted.",
  ];
  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <section
      className="bg-brand-navy overflow-hidden py-4"
      aria-label="Announcement ticker"
    >
      <div className="flex animate-ticker whitespace-nowrap">
        {allItems.map((item, i) => (
          <span
            key={`ticker-${i}-${item}`}
            className="inline-flex items-center gap-3 px-8 text-sm font-semibold text-white/90 font-jakarta"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand-orange shrink-0"
              aria-hidden="true"
            />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

// ── About Section ─────────────────────────────────────────────────────────────
function AboutSection() {
  const stats = [
    { icon: Store, label: "Partner Shops", value: "50+" },
    { icon: MapPin, label: "Launch Area", value: "Whitefield" },
    { icon: Clock, label: "Delivery Time", value: "< 30 min" },
    { icon: TrendingUp, label: "Commission", value: "20%" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-divider mb-6" aria-hidden="true" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sora">
              Support Local.{" "}
              <span className="text-brand-orange">Order Local.</span>
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-6 font-jakarta">
              CityCart is a hyperlocal marketplace designed to empower
              neighborhood stores and provide faster deliveries to nearby
              customers.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed mb-6 font-jakarta">
              We believe local businesses are the backbone of our city. Our
              mission is to digitally connect every shop to every home.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-4 py-2 rounded-full bg-orange-50 text-brand-orange text-sm font-semibold font-jakarta border border-orange-100">
                🏪 Local Shops
              </span>
              <span className="px-4 py-2 rounded-full bg-green-50 text-brand-green text-sm font-semibold font-jakarta border border-green-100">
                🛍 Fast Delivery
              </span>
              <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold font-jakarta border border-blue-100">
                📍 Whitefield First
              </span>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="p-6 rounded-2xl bg-brand-cream border border-border card-hover"
              >
                <div className="h-12 w-12 rounded-xl gradient-orange flex items-center justify-center mb-4 shadow-md">
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1 font-sora">
                  {value}
                </div>
                <div className="text-sm text-foreground/60 font-jakarta">
                  {label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const cards = [
    {
      icon: Store,
      emoji: "🏪",
      title: "For Shop Owners",
      color: "orange",
      description:
        "List your products online and increase daily sales without increasing rent or staff.",
      items: [
        "Reach nearby apartment customers",
        "Transparent 20% commission",
        "Weekly settlements",
        "Delivery handled by platform",
      ],
    },
    {
      icon: ShoppingBag,
      emoji: "🛍",
      title: "For Customers",
      color: "green",
      description: "Order from nearby shops and get fast doorstep delivery.",
      items: [
        "Fresh local products",
        "Faster delivery",
        "Support neighborhood businesses",
        "Launch offers & cashback",
      ],
    },
    {
      icon: Bike,
      emoji: "🚴",
      title: "For Delivery Partners",
      color: "navy",
      description: "Earn flexible income by delivering within your area.",
      items: [
        "Per-order earnings",
        "Weekly payouts",
        "Incentives & bonuses",
        "Flexible working hours",
      ],
    },
  ];

  const colorMap: Record<
    string,
    { bg: string; header: string; border: string }
  > = {
    orange: {
      bg: "bg-orange-50",
      header: "gradient-orange",
      border: "border-orange-100",
    },
    green: {
      bg: "bg-green-50",
      header: "gradient-green",
      border: "border-green-100",
    },
    navy: {
      bg: "bg-slate-50",
      header: "gradient-navy",
      border: "border-slate-100",
    },
  };

  return (
    <section id="how-it-works" className="py-24 bg-brand-cream">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-divider mx-auto mb-6" aria-hidden="true" />
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-sora">
            How It <span className="text-brand-orange">Works</span>
          </h2>
          <p className="text-lg text-foreground/60 font-jakarta">
            One platform. Three ways to win.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map(
            ({ icon: Icon, emoji, title, color, description, items }, i) => {
              const c = colorMap[color];
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`rounded-3xl overflow-hidden shadow-lg border ${c.border} card-hover`}
                >
                  {/* Card header */}
                  <div className={`${c.header} p-6 flex items-center gap-3`}>
                    <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <span aria-hidden="true">{emoji}</span>
                      <h3 className="text-lg font-bold text-white font-sora">
                        {title}
                      </h3>
                    </div>
                  </div>
                  {/* Card body */}
                  <div className={`${c.bg} p-6`}>
                    <p className="text-foreground/70 font-jakarta mb-5 text-sm leading-relaxed">
                      {description}
                    </p>
                    <ul className="space-y-3">
                      {items.map((item) => (
                        <CheckItem
                          key={item}
                          text={item}
                          green={color === "green"}
                        />
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}

// ── Launch Section ────────────────────────────────────────────────────────────
function LaunchSection() {
  const launchDate = new Date("2026-03-31T00:00:00");
  const { days, hours, minutes, seconds } = useCountdown(launchDate);

  return (
    <section
      id="launch"
      className="py-24 bg-brand-navy relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-brand-green/10 blur-3xl -translate-x-1/2 translate-y-1/2"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
            <MapPin className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            <span className="text-sm font-semibold text-white/90 font-jakarta">
              Starting with Whitefield, Bangalore
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-sora">
            Launching First in{" "}
            <span className="text-brand-orange">Whitefield, Bangalore</span>
          </h2>
          <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto font-jakarta">
            We are starting hyperlocal operations in Whitefield with selected
            partner shops and expanding area-by-area. Register today to become
            an early member of the launch.
          </p>

          {/* Countdown */}
          <div
            role="timer"
            aria-live="polite"
            className="flex justify-center gap-4 md:gap-8 mb-12"
          >
            <CountdownBlock value={days} label="Days" />
            <CountdownBlock value={hours} label="Hours" />
            <CountdownBlock value={minutes} label="Minutes" />
            <CountdownBlock value={seconds} label="Seconds" />
          </div>

          <a
            href="#register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white gradient-orange shadow-2xl hover:-translate-y-1 transition-all font-sora"
          >
            Register for Early Access
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ── Registration Form ─────────────────────────────────────────────────────────
function RegistrationSection() {
  const [form, setForm] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    role: "Customer",
    area: "",
  });
  const [success, setSuccess] = useState(false);
  const mutation = useSubmitRegistration();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync({
        fullName: form.fullName,
        mobileNumber: form.mobileNumber,
        email: form.email,
        roleText: form.role,
        area: form.area,
      });
      setSuccess(true);
      setForm({
        fullName: "",
        mobileNumber: "",
        email: "",
        role: "Customer",
        area: "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground font-jakarta text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all";

  return (
    <section id="register" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Why Join Early */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-divider mb-6" aria-hidden="true" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sora">
              Why Join <span className="text-brand-orange">Early?</span>
            </h2>
            <p className="text-lg text-foreground/60 font-jakarta mb-8">
              Early partners grow with us.
            </p>

            <ul className="space-y-4 mb-10" aria-label="Early join benefits">
              {[
                "Priority onboarding",
                "Reduced commission for first 50 shops",
                "Marketing support during launch",
                "Exclusive launch incentives",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div
                    className="h-8 w-8 rounded-full gradient-orange flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <CheckCircle2 className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-jakarta text-foreground/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Trust signals */}
            <div className="p-6 rounded-2xl bg-green-50 border border-green-100">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck
                  className="h-5 w-5 text-brand-green"
                  aria-hidden="true"
                />
                <span className="font-bold text-foreground font-sora">
                  Built on Trust
                </span>
              </div>
              <ul className="space-y-2" aria-label="Trust commitments">
                {[
                  "Transparent commission structure",
                  "Secure payment systems",
                  "Data protection",
                  "Clear weekly settlements",
                  "Professional operational support",
                ].map((item) => (
                  <CheckItem key={item} text={item} green />
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="p-8 md:p-10 rounded-3xl shadow-2xl bg-white border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-2 font-sora">
                Join the Launch Movement
              </h3>
              <p className="text-foreground/60 font-jakarta mb-8 text-sm">
                Be among the first to experience CityCart.
              </p>

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="h-16 w-16 rounded-full gradient-green flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <CheckCircle2
                        className="h-8 w-8 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2 font-sora">
                      You&apos;re Registered!
                    </h4>
                    <p className="text-foreground/60 font-jakarta">
                      Thank you for registering. Our team will contact you
                      before launch.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="mt-6 text-sm text-brand-orange font-semibold hover:underline font-jakarta"
                    >
                      Register another →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="reg-fullName"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Full Name *
                      </label>
                      <input
                        id="reg-fullName"
                        type="text"
                        className={inputClass}
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reg-mobile"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="reg-mobile"
                        type="tel"
                        className={inputClass}
                        placeholder="+91 98765 43210"
                        value={form.mobileNumber}
                        onChange={(e) =>
                          setForm({ ...form, mobileNumber: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reg-email"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Email Address *
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        className={inputClass}
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reg-role"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Select Role *
                      </label>
                      <select
                        id="reg-role"
                        className={inputClass}
                        value={form.role}
                        onChange={(e) =>
                          setForm({ ...form, role: e.target.value })
                        }
                        required
                      >
                        <option value="Shop Owner">Shop Owner</option>
                        <option value="Delivery Partner">
                          Delivery Partner
                        </option>
                        <option value="Customer">Customer</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="reg-area"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Area / Location *
                      </label>
                      <input
                        id="reg-area"
                        type="text"
                        className={inputClass}
                        placeholder="e.g. Whitefield, ITPL, Marathahalli"
                        value={form.area}
                        onChange={(e) =>
                          setForm({ ...form, area: e.target.value })
                        }
                        required
                      />
                    </div>

                    {mutation.isError && (
                      <p
                        className="text-sm text-red-600 font-jakarta"
                        role="alert"
                      >
                        Something went wrong. Please try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="w-full py-4 rounded-xl text-base font-bold text-white gradient-orange shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed font-sora"
                    >
                      {mutation.isPending
                        ? "Registering..."
                        : "Register for Early Access"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Business Model ────────────────────────────────────────────────────────────
function BusinessModelSection() {
  const items = [
    {
      icon: "💸",
      title: "20% Commission",
      desc: "Per product sold via platform",
    },
    {
      icon: "🚚",
      title: "Delivery Charges",
      desc: "Based on cart value and distance",
    },
    {
      icon: "⭐",
      title: "Featured Promotions",
      desc: "Highlighted shop visibility packages",
    },
    {
      icon: "💎",
      title: "Subscription Plans",
      desc: "Premium visibility for partner shops",
    },
  ];

  return (
    <section id="business" className="py-24 bg-brand-cream">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-divider mx-auto mb-6" aria-hidden="true" />
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-sora">
            How CityCart{" "}
            <span className="text-brand-orange">Generates Revenue</span>
          </h2>
          <p className="text-lg text-foreground/60 font-jakarta max-w-xl mx-auto">
            Our model ensures profitability while keeping operations
            sustainable.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-border shadow-sm card-hover text-center"
            >
              <div className="text-4xl mb-4" aria-hidden="true">
                {icon}
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 font-sora">
                {title}
              </h3>
              <p className="text-sm text-foreground/60 font-jakarta">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Trust Section ─────────────────────────────────────────────────────────────
function TrustSection() {
  const trustItems = [
    "Transparent commission structure",
    "Secure payment systems",
    "Data protection",
    "Clear weekly settlements",
    "Professional operational support",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="section-divider mx-auto mb-6" aria-hidden="true" />
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 font-sora">
            Built on <span className="text-brand-green">Trust</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustItems.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-100"
              >
                <div
                  className="h-8 w-8 rounded-full gradient-green flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <CheckCircle2 className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-foreground/80 font-jakarta">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Investor Section ──────────────────────────────────────────────────────────
function InvestorSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    investmentRange: "fiftyKToOneL",
    message: "",
  });
  const [success, setSuccess] = useState(false);
  const mutation = useSubmitInvestorLead();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync({
        fullName: form.fullName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        investmentRangeText: form.investmentRange,
        message: form.message,
      });
      setSuccess(true);
      setForm({
        fullName: "",
        email: "",
        phoneNumber: "",
        investmentRange: "fiftyKToOneL",
        message: "",
      });
    } catch (err) {
      console.error(err);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground font-jakarta text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green transition-all";

  return (
    <section
      id="invest"
      className="py-24 bg-brand-navy relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full bg-brand-orange/10 blur-3xl -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-brand-green/10 blur-3xl translate-x-1/2 translate-y-1/2"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-divider mb-6" aria-hidden="true" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-sora">
              Invest in the Future of{" "}
              <span className="text-brand-orange">Hyperlocal Commerce</span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-6 font-jakarta">
              India&apos;s quick commerce industry is growing rapidly. While
              platforms like{" "}
              <span className="text-white font-semibold">Blinkit</span> and{" "}
              <span className="text-white font-semibold">Swiggy</span> have
              proven demand, CityCart focuses on hyperlocal, area-by-area
              dominance.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mb-10 font-jakarta">
              We are currently raising seed capital to expand operations across
              Bangalore.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Market Size",
                  value: "$3B+",
                  sub: "Quick commerce in India",
                },
                {
                  label: "Target Launch",
                  value: "Q1 2026",
                  sub: "Whitefield pilot",
                },
                { label: "Commission", value: "20%", sub: "Per transaction" },
                {
                  label: "Growth Model",
                  value: "Area x Area",
                  sub: "Expansion strategy",
                },
              ].map(({ label, value, sub }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-white/10 border border-white/10"
                >
                  <div className="text-xl font-bold text-brand-orange font-sora">
                    {value}
                  </div>
                  <div className="text-sm font-semibold text-white font-sora">
                    {label}
                  </div>
                  <div className="text-xs text-white/50 font-jakarta mt-0.5">
                    {sub}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="p-8 md:p-10 rounded-3xl bg-white shadow-2xl">
              <h3 className="text-2xl font-bold text-foreground mb-2 font-sora">
                Investor Interest Form
              </h3>
              <p className="text-foreground/60 font-jakarta mb-8 text-sm">
                Connect with our founding team and receive the pitch deck.
              </p>

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="h-16 w-16 rounded-full gradient-orange flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Star className="h-8 w-8 text-white" aria-hidden="true" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2 font-sora">
                      Interest Submitted!
                    </h4>
                    <p className="text-foreground/60 font-jakarta">
                      Our team will connect with you and share the detailed
                      pitch deck.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSuccess(false)}
                      className="mt-6 text-sm text-brand-orange font-semibold hover:underline font-jakarta"
                    >
                      Submit another interest →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="inv-fullName"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inv-fullName"
                        type="text"
                        className={inputClass}
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inv-email"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Email *
                      </label>
                      <input
                        id="inv-email"
                        type="email"
                        className={inputClass}
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inv-phone"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="inv-phone"
                        type="tel"
                        className={inputClass}
                        placeholder="+91 98765 43210"
                        value={form.phoneNumber}
                        onChange={(e) =>
                          setForm({ ...form, phoneNumber: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inv-range"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Investment Range *
                      </label>
                      <select
                        id="inv-range"
                        className={inputClass}
                        value={form.investmentRange}
                        onChange={(e) =>
                          setForm({ ...form, investmentRange: e.target.value })
                        }
                        required
                      >
                        <option value="fiftyKToOneL">₹50K – ₹1 Lakh</option>
                        <option value="oneLToTenL">₹1 Lakh – ₹10 Lakhs</option>
                        <option value="tenLPlus">₹10 Lakhs+</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inv-message"
                        className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                      >
                        Message
                      </label>
                      <textarea
                        id="inv-message"
                        className={`${inputClass} resize-none`}
                        rows={3}
                        placeholder="Tell us about your investment interest..."
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                      />
                    </div>

                    {mutation.isError && (
                      <p
                        className="text-sm text-red-600 font-jakarta"
                        role="alert"
                      >
                        Something went wrong. Please try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="w-full py-4 rounded-xl text-base font-bold text-white gradient-orange shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed font-sora"
                    >
                      {mutation.isPending
                        ? "Submitting..."
                        : "Submit Investor Interest"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img
              src="/assets/generated/citycart-logo-transparent.dim_400x120.png"
              alt="CityCart logo"
              className="h-12 w-auto object-contain mb-4 brightness-[10] contrast-50"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <p className="text-white/60 font-jakarta text-sm leading-relaxed">
              Built for Bangalore. Built for Growth.
            </p>
            <p className="mt-4 text-white/40 font-jakarta text-xs">
              Your Area. Your Shops. Your Delivery.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-5 font-sora">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "#about" },
                { label: "Contact", href: "mailto:Citycart5600@gmail.com" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms & Conditions", href: "/terms" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/70 hover:text-white text-sm font-jakarta transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-5 font-sora">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:Citycart5600@gmail.com"
                  className="text-white/70 hover:text-white text-sm font-jakarta transition-colors flex items-center gap-2"
                >
                  <span className="text-brand-orange" aria-hidden="true">
                    ✉
                  </span>
                  Citycart5600@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:8088280652"
                  className="text-white/70 hover:text-white text-sm font-jakarta transition-colors flex items-center gap-2"
                >
                  <span className="text-brand-orange" aria-hidden="true">
                    📞
                  </span>
                  8088280652
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918088280652"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white text-sm font-jakarta transition-colors flex items-center gap-2"
                >
                  <SiWhatsapp className="text-brand-green" aria-hidden="true" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm font-jakarta">
            © {year} CityCart. All rights reserved.
          </p>
          <p className="text-white/30 text-xs font-jakarta">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── WhatsApp FAB ──────────────────────────────────────────────────────────────
function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/918088280652"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 300 }}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-brand-green flex items-center justify-center shadow-2xl hover:scale-110 transition-transform whatsapp-pulse"
      aria-label="Chat on WhatsApp"
    >
      <SiWhatsapp
        className="h-7 w-7 text-white relative z-10"
        aria-hidden="true"
      />
    </motion.a>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <SocialProofBanner />
        <AboutSection />
        <HowItWorksSection />
        <LaunchSection />
        <RegistrationSection />
        <BusinessModelSection />
        <TrustSection />
        <InvestorSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
