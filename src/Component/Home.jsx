import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Map,
  Play,
  Search,
  Shield,
} from "lucide-react";
import { useEffect, useState } from "react";

const Homepage = () => {
  const [stats, setStats] = useState([
    { value: 0, target: 1.3, suffix: "M+", label: "Annual Road Deaths" },
    { value: 0, target: 50, suffix: "M+", label: "Injuries Yearly" },
    { value: 0, target: 85, suffix: "%", label: "Preventable Accidents" },
    { value: 0, target: 40, suffix: "%", label: "Risk Reduction with AI" },
  ]);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const currentValue = Math.floor(stat.target * progress);

        setStats((prev) =>
          prev.map((s, i) => (i === index ? { ...s, value: currentValue } : s))
        );

        if (currentStep === steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, []);

  const features = [
    {
      icon: Search,
      title: "Road Analysis",
      description:
        "Search any road to see accident causes and get driving recommendations to avoid accidents.",
      href: "#analysis",
      color: "red",
    },
    {
      icon: Map,
      title: "Risk Zones",
      description:
        "Visualize high-risk and low-risk areas on interactive maps with real-time danger levels.",
      href: "#risk-zones",
      color: "orange",
    },
    {
      icon: AlertTriangle,
      title: "Accident Reports",
      description:
        "Access detailed accident reports with causes, patterns, and prevention strategies.",
      href: "#reports",
      color: "yellow",
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: "Search Your Route",
      description:
        "Enter the road or route you want to analyze for accident history and risks.",
      icon: Search,
    },
    {
      step: 2,
      title: "View Risk Analysis",
      description:
        "See accident causes, dangerous spots, and get driving recommendations.",
      icon: BarChart3,
    },
    {
      step: 3,
      title: "Drive Safer",
      description:
        "Apply the insights to avoid common mistakes and dangerous situations.",
      icon: Shield,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100">
      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-r from-red-900 to-red-700 text-white py-20"
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-800/50 border border-red-600 mb-6">
                <Shield className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">
                  AI-Powered Road Safety
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Drive Smarter,
                <span className="text-red-300"> Drive Safer </span>
                with AI Insights
              </h1>
              <p className="text-xl text-red-100 mb-8 leading-relaxed">
                Analyze road accident patterns, understand causes, and get
                personalized driving recommendations to prevent accidents before
                they happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-white text-red-700 font-bold rounded-lg hover:bg-red-50 transition-all duration-200 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center">
                  Analyze Your Route <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-200 flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="text-center p-6 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div className="text-3xl font-bold text-white mb-2">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-red-200 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-400/30 rounded-lg">
                  <p className="text-yellow-100 text-sm text-center">
                    AI analysis can help prevent up to 40% of accidents through
                    predictive insights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Make Every Drive Safer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI-powered platform helps drivers understand road risks and
              make better driving decisions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const colorClasses = {
                red: "bg-red-100 text-red-600",
                orange: "bg-orange-100 text-orange-600",
                yellow: "bg-yellow-100 text-yellow-600",
              };

              return (
                <a
                  key={index}
                  href={feature.href}
                  className="group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-200 cursor-pointer block"
                >
                  <div
                    className={`w-16 h-16 ${
                      colorClasses[feature.color]
                    } rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <div className="text-red-600 font-semibold flex items-center hover:text-red-700 transition-colors">
                    Explore <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-red-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Three simple steps to transform your driving safety with
              AI-powered insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-red-200 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Shield className="h-16 w-16 text-red-600 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Start Driving Safer Today
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of drivers who are already using AI insights to
            prevent accidents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-500 transition-all duration-200 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
              Search Your Route
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:border-red-600 hover:text-red-600 transition-all duration-200">
              View Risk Map
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
