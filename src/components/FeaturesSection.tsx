import { Shield, Zap, Globe, Users, BarChart3, Smartphone, Lock, Cloud } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption with SOC 2 compliance and advanced threat protection for your business data.",
    category: "Security",
    color: "success"
  },
  {
    icon: Zap,
    title: "Lightning Performance",
    description: "Optimized infrastructure delivering sub-second response times with 99.9% uptime guarantee.",
    category: "Performance",
    color: "warning"
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Available in 50+ countries with local data centers and multi-region redundancy.",
    category: "Infrastructure",
    color: "primary"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Advanced team management with role-based permissions and real-time collaboration tools.",
    category: "Collaboration",
    color: "secondary"
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Comprehensive insights with custom dashboards, reporting, and business intelligence tools.",
    category: "Analytics",
    color: "accent"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Native mobile experience with offline capabilities and seamless synchronization.",
    category: "Mobile",
    color: "primary"
  },
  {
    icon: Lock,
    title: "Privacy Protection",
    description: "GDPR compliant with zero-knowledge encryption and complete data ownership control.",
    category: "Privacy",
    color: "success"
  },
  {
    icon: Cloud,
    title: "Cloud Integration",
    description: "Seamless integration with popular cloud services and enterprise software solutions.",
    category: "Integration",
    color: "secondary"
  }
];

const FeaturesSection = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const categories = Array.from(new Set(features.map(f => f.category)));

  const filteredFeatures = activeCategory 
    ? features.filter(f => f.category === activeCategory)
    : features;

  return (
    <section className="py-32 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      
      <div className="container mx-auto max-w-7xl relative">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20 fade-in">
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-muted-light">Professional Features</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Why <span className="gradient-text">Professionals</span> Choose Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover the enterprise-grade features that make us the preferred choice 
            for Fortune 500 companies and growing businesses worldwide.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 fade-in-delayed">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              !activeCategory 
                ? 'bg-primary text-primary-foreground shadow-lg' 
                : 'glass-button'
            }`}
          >
            All Features
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category 
                  ? 'bg-primary text-primary-foreground shadow-lg' 
                  : 'glass-button'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFeatures.map((feature, index) => (
            <div 
              key={index}
              className="glass-card-elevated p-8 hover-scale group cursor-pointer feature-card fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className={`w-16 h-16 rounded-2xl p-4 mb-6 group-hover:scale-110 transition-all duration-300 ${
                  feature.color === 'success' ? 'bg-success/20' :
                  feature.color === 'warning' ? 'bg-warning/20' :
                  feature.color === 'primary' ? 'bg-primary/20' :
                  feature.color === 'secondary' ? 'bg-secondary/20' :
                  'bg-accent/20'
                }`}>
                  <feature.icon className={`w-full h-full ${
                    feature.color === 'success' ? 'text-success' :
                    feature.color === 'warning' ? 'text-warning' :
                    feature.color === 'primary' ? 'text-primary' :
                    feature.color === 'secondary' ? 'text-secondary' :
                    'text-accent'
                  }`} />
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-semibold text-glass-foreground">
                    {feature.title}
                  </h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    feature.color === 'success' ? 'bg-success/20 text-success' :
                    feature.color === 'warning' ? 'bg-warning/20 text-warning' :
                    feature.color === 'primary' ? 'bg-primary/20 text-primary' :
                    feature.color === 'secondary' ? 'bg-secondary/20 text-secondary' :
                    'bg-accent/20 text-accent'
                  }`}>
                    {feature.category}
                  </span>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20 fade-in-delayed">
          <div className="glass-card-elevated p-8 rounded-3xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Ready to Experience Professional Excellence?
            </h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of professionals who've already transformed their workflow.
            </p>
            <button className="hero-button">
              Start Your Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;