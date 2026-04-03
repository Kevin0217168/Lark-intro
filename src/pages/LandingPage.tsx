import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Bird,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Shield,
  Zap,
  Cpu,
  Cloud,
  BarChart3,
  Smartphone,
  Globe,
  Lock,
  Layers,
  Activity,
  Settings,
  ExternalLink,
  MapPin,
  Phone,
  Mail,
  Code,
  Send,
  Users,
  Award,
} from "lucide-react";

// ============ 可配置数据 ============

const MAIN_SITE_URL = "https://lark.mintlab.top?from_landing_page=true";

interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  gradient: string;
  bgGradient: string;
  icon: React.ReactNode;
  stats?: { label: string; value: string }[];
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 1,
    title: "云雀 Lark",
    subtitle: "智慧鸟厂管理系统",
    description:
      "基于物联网技术的智能养殖管理平台，实时监控环境数据，精准控制养殖环境，让每一只鸟都生活在最佳状态。",
    ctaText: "进入系统",
    ctaLink: MAIN_SITE_URL,
    gradient: "from-violet-500/90 via-purple-500/90 to-pink-500/90",
    bgGradient: "from-[#e8d5f5] via-[#f0c8e0] to-[#f5d5c8]",
    icon: <Bird className="w-14 h-14" />,
    stats: [
      { label: "在线设备", value: "1/4" },
      { label: "最高温度", value: "42.78°C" },
      { label: "最高湿度", value: "70.53%" },
    ],
  },
  {
    id: 2,
    title: "智能监控",
    subtitle: "24小时不间断守护",
    description:
      "温湿度、光照、空气质量等多维度环境数据采集与分析，异常情况实时告警，确保养殖环境始终处于最佳状态。",
    ctaText: "了解更多",
    ctaLink: "#features",
    gradient: "from-blue-500/90 via-cyan-500/90 to-teal-400/90",
    bgGradient: "from-[#d5e8f5] via-[#c8e0f0] to-[#d5f0e8]",
    icon: <Activity className="w-14 h-14" />,
    stats: [
      { label: "监控点位", value: "128" },
      { label: "告警次数", value: "3" },
      { label: "在线率", value: "99.2%" },
    ],
  },
  {
    id: 3,
    title: "数据驱动",
    subtitle: "科学养殖决策",
    description:
      "强大的数据分析引擎，可视化报表一目了然。历史数据追溯、趋势预测分析，为养殖决策提供科学依据。",
    ctaText: "查看演示",
    ctaLink: "#tech",
    gradient: "from-amber-500/90 via-orange-500/90 to-red-500/90",
    bgGradient: "from-[#f5e8d5] via-[#f0dcc8] to-[#f5d5d5]",
    icon: <BarChart3 className="w-14 h-14" />,
    stats: [
      { label: "数据报表", value: "24" },
      { label: "分析模型", value: "12" },
      { label: "预测精度", value: "95%" },
    ],
  },
];

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  cardGradient: string;
  iconBg: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: <Activity className="w-7 h-7" />,
    title: "实时监控",
    description: "多维度环境数据采集，温度、湿度、光照、空气质量实时监测，异常自动告警。",
    cardGradient: "from-violet-500 to-purple-600",
    iconBg: "from-violet-500 to-purple-600",
  },
  {
    icon: <BarChart3 className="w-7 h-7" />,
    title: "数据分析",
    description: "可视化数据报表，历史趋势分析，智能预测模型，助力科学养殖决策。",
    cardGradient: "from-blue-500 to-cyan-500",
    iconBg: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: "远程控制",
    description: "支持手机端远程操作，随时随地管理鸟厂设备，通风、照明、温控一键控制。",
    cardGradient: "from-emerald-500 to-teal-500",
    iconBg: "from-emerald-500 to-teal-500",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "安全防护",
    description: "多级权限管理，数据加密传输，操作日志审计，全方位保障系统安全。",
    cardGradient: "from-amber-500 to-orange-500",
    iconBg: "from-amber-500 to-orange-500",
  },
  {
    icon: <Cloud className="w-7 h-7" />,
    title: "云端部署",
    description: "支持私有化部署与云端服务，弹性扩展架构，满足不同规模鸟厂需求。",
    cardGradient: "from-pink-500 to-rose-500",
    iconBg: "from-pink-500 to-rose-500",
  },
  {
    icon: <Layers className="w-7 h-7" />,
    title: "多设备管理",
    description: "统一管理平台，支持多鸟厂、多区域、多设备集中管控，提升管理效率。",
    cardGradient: "from-indigo-500 to-violet-500",
    iconBg: "from-indigo-500 to-violet-500",
  },
];

interface TechItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
}

const TECH_ITEMS: TechItem[] = [
  {
    icon: <Zap className="w-7 h-7" />,
    title: "高性能架构",
    description: "基于现代前端框架构建，响应式渲染引擎，毫秒级数据更新，确保系统流畅运行。",
    tags: ["React 18", "Vue 3", "TypeScript", "Vite 5"],
  },
  {
    icon: <Cpu className="w-7 h-7" />,
    title: "物联网接入",
    description: "支持多种通信协议，MQTT、WebSocket、HTTP 多协议接入，兼容主流传感器设备。",
    tags: ["MQTT", "WebSocket", "REST API", "Modbus"],
  },
  {
    icon: <Lock className="w-7 h-7" />,
    title: "安全可靠",
    description: "端到端数据加密，RBAC 权限模型，操作审计追踪，符合等保三级要求。",
    tags: ["HTTPS", "JWT", "AES-256", "RBAC"],
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: "弹性扩展",
    description: "微服务架构设计，容器化部署，支持水平扩展，轻松应对业务增长。",
    tags: ["Docker", "K8s", "微服务", "CI/CD"],
  },
];

interface StatItem {
  value: string;
  label: string;
  icon: React.ReactNode;
}

const STATS: StatItem[] = [
  { value: "500+", label: "接入鸟厂", icon: <Bird className="w-5 h-5" /> },
  { value: "99.9%", label: "系统可用率", icon: <Award className="w-5 h-5" /> },
  { value: "10万+", label: "监控设备", icon: <Cpu className="w-5 h-5" /> },
  { value: "24/7", label: "技术支持", icon: <Settings className="w-5 h-5" /> },
];

interface FooterLink {
  label: string;
  href: string;
}

const FOOTER_LINKS: { title: string; links: FooterLink[] }[] = [
  {
    title: "产品",
    links: [
      { label: "功能介绍", href: "#features" },
      { label: "技术架构", href: "#tech" },
      { label: "价格方案", href: "#pricing" },
      { label: "更新日志", href: "#changelog" },
    ],
  },
  {
    title: "支持",
    links: [
      { label: "帮助中心", href: "#help" },
      { label: "API 文档", href: "#api" },
      { label: "社区论坛", href: "#community" },
      { label: "联系我们", href: "#contact" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于我们", href: "#about" },
      { label: "加入我们", href: "#careers" },
      { label: "新闻动态", href: "#news" },
      { label: "合作伙伴", href: "#partners" },
    ],
  },
];

// ============ 组件 ============

function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % BANNER_SLIDES.length) + BANNER_SLIDES.length) % BANNER_SLIDES.length);
    },
    []
  );

  useEffect(() => {
    const timer = setInterval(() => {
      goTo(current + 1);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, goTo]);

  const slide = BANNER_SLIDES[current];

  return (
    <div className="relative overflow-hidden">
      {/* Mountain-like background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient} transition-all duration-1000`}
      />

      {/* Mountain silhouettes */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute bottom-0 left-0 w-full h-64 sm:h-80 opacity-30"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="rgba(139, 154, 70, 0.3)"
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,165.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path
            fill="rgba(100, 120, 50, 0.2)"
            d="M0,288L60,272C120,256,240,224,360,218.7C480,213,600,235,720,240C840,245,960,235,1080,213.3C1200,192,1320,160,1380,144L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      {/* Decorative floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-3 h-3 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "0s", animationDuration: "3s" }} />
        <div className="absolute top-40 right-[15%] w-2 h-2 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "1s", animationDuration: "4s" }} />
        <div className="absolute top-60 left-[25%] w-2.5 h-2.5 rounded-full bg-white/35 animate-bounce" style={{ animationDelay: "0.5s", animationDuration: "3.5s" }} />
        <div className="absolute top-32 right-[30%] w-2 h-2 rounded-full bg-white/25 animate-bounce" style={{ animationDelay: "2s", animationDuration: "5s" }} />
        <div className="absolute top-80 left-[60%] w-3 h-3 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: "1.5s", animationDuration: "4.5s" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="text-center text-gray-800">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/60 backdrop-blur-sm mb-6 shadow-lg">
            <span className="text-[#8B9A46]">{slide.icon}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-3 text-gray-900">
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl font-medium text-[#8B9A46] mb-6">{slide.subtitle}</p>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-600 mb-10 leading-relaxed">
            {slide.description}
          </p>

          {/* Stats preview */}
          {slide.stats && (
            <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
              {slide.stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="text-lg font-bold text-gray-900">{stat.value}</span>
                  <span className="text-sm text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-[#8B9A46] hover:bg-[#7a8a3e] text-white px-8 h-12 text-base font-semibold rounded-full shadow-lg shadow-[#8B9A46]/25"
              onClick={() => window.open(slide.ctaLink, "_blank")}
            >
              {slide.ctaText}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-white/80 px-8 h-12 text-base rounded-full"
              onClick={() => {
                const el = document.getElementById("features");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              了解更多
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => goTo(current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:bg-white/80 transition-colors shadow-sm"
        aria-label="上一张"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo(current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:bg-white/80 transition-colors shadow-sm"
        aria-label="下一张"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {BANNER_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`transition-all duration-300 rounded-full ${
              index === current
                ? "w-8 h-2.5 bg-[#8B9A46]"
                : "w-2.5 h-2.5 bg-gray-400/50 hover:bg-gray-400/70"
            }`}
            aria-label={`第 ${index + 1} 张`}
          />
        ))}
      </div>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="relative -mt-10 z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <Card className="shadow-xl shadow-black/5 border-0 bg-white/90 backdrop-blur-sm">
        <CardContent className="p-6 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B9A46]/10 text-[#8B9A46] mb-3">
                  {stat.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-[#f5f3ee]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-4 py-1 text-sm bg-[#8B9A46]/10 text-[#8B9A46] border-0"
          >
            核心功能
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            全方位的智慧养殖解决方案
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            从环境监测到智能控制，从数据分析到远程管理，云雀 Lark 为您提供一站式鸟厂管理服务。
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <Card
              key={index}
              className="group border-0 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden bg-white"
            >
              <CardContent className="p-6">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.iconBg} text-white mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechSection() {
  return (
    <section id="tech" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge
            variant="secondary"
            className="mb-4 px-4 py-1 text-sm bg-[#8B9A46]/10 text-[#8B9A46] border-0"
          >
            技术架构
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            先进可靠的技术栈
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            采用业界领先的技术架构，确保系统的高性能、高可用与高安全。
          </p>
        </div>

        {/* Tech cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {TECH_ITEMS.map((tech, index) => (
            <Card
              key={index}
              className="border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 bg-white"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B9A46] to-[#a3b35c] text-white flex items-center justify-center">
                    {tech.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{tech.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {tech.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tech.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#8B9A46]/10 text-[#8B9A46]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-[#f5f3ee]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 overflow-hidden shadow-xl">
          <div className="relative bg-gradient-to-br from-[#8B9A46] via-[#9aad55] to-[#a3b35c] p-10 sm:p-16 text-center">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/10 blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm mb-6">
                <Bird className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                开启智慧养殖新时代
              </h2>
              <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
                立即体验云雀 Lark 智慧鸟厂管理系统，让科技为您的养殖事业赋能。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-white text-[#8B9A46] hover:bg-white/90 px-8 h-12 text-base font-semibold rounded-full shadow-lg"
                  onClick={() => window.open(MAIN_SITE_URL, "_blank")}
                >
                  进入主站
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-[#8B9A46] hover:bg-white/90 px-8 h-12 text-base font-semibold rounded-full shadow-lg"
                >
                  预约演示
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2d3025] text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B9A46] to-[#a3b35c] flex items-center justify-center">
                <Bird className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">云雀 Lark</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm text-sm">
              专注于智慧鸟厂管理系统的研发与服务，以物联网技术赋能传统养殖业，推动行业数字化转型。
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Kevin0217168/Lark-intro"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="代码仓库"
              >
                <Code className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="消息"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="社区"
              >
                <Users className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-white/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>© 2024 云雀 Lark. All rights reserved.</span>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">
              隐私政策
            </a>
            <span>|</span>
            <a href="#" className="hover:text-gray-300 transition-colors">
              服务条款
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              北京市海淀区中关村科技园
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              400-888-9999
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              contact@lark.example.com
            </span>
          </div>
        </div>

        {/* ICP */}
        <div className="pb-8 text-center text-xs text-gray-600">
          <p>
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              豫ICP备2026008104号
            </a>
            {" | "}
            <a
              href="https://beian.mps.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              豫公网安备41010502007493号
            </a>
            {" | "}
            <a
              href="https://icp.gov.moe/?keyword=20261324/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              萌ICP备20261324号
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ============ 主页面 ============

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f5f3ee]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B9A46] to-[#a3b35c] flex items-center justify-center">
                <Bird className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-[#8B9A46]">Lark</span>
            </div>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm text-gray-600 hover:text-[#8B9A46] transition-colors"
              >
                功能介绍
              </a>
              <a
                href="#tech"
                className="text-sm text-gray-600 hover:text-[#8B9A46] transition-colors"
              >
                技术架构
              </a>
              <a
                href="#contact"
                className="text-sm text-gray-600 hover:text-[#8B9A46] transition-colors"
              >
                联系我们
              </a>
            </nav>

            {/* CTA */}
            <Button
              size="sm"
              className="bg-[#8B9A46] hover:bg-[#7a8a3e] text-white rounded-full px-5 h-9 text-sm"
              onClick={() => window.open(MAIN_SITE_URL, "_blank")}
            >
              进入主站
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16" />

      {/* Banner */}
      <BannerCarousel />

      {/* Stats */}
      <StatsSection />

      {/* Features */}
      <FeaturesSection />

      {/* Tech */}
      <TechSection />

      {/* CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
