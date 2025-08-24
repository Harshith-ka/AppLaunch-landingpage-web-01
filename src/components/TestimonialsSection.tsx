import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Deva",
    role: "Chief Technology Officer",
    company: "TechCorp Industries",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
    content: "This platform revolutionized our entire development workflow. The QR code deployment feature alone saved us countless hours. Absolutely game-changing for our enterprise operations.",
    rating: 5,
    highlight: "Saved 40+ hours/week"
  },
  {
    name: "Varadha", 
    role: "VP of Engineering",
    company: "Innovation Labs",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "I've evaluated dozens of enterprise solutions, but this stands out for its seamless integration and professional-grade security. The team collaboration features are exceptional.",
    rating: 5,
    highlight: "99.9% uptime achieved"
  },
  {
    name: "Vishnu",
    role: "Digital Transformation Lead", 
    company: "Global Solutions Inc",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "Finally, a solution that delivers on its promises. The analytics dashboard provides insights we never had before, and the mobile-first approach fits perfectly with our remote team.",
    rating: 5,
    highlight: "300% ROI in 6 months"
  },
  {
    name: "Raja Manar",
    role: "Head of Operations",
    company: "Enterprise Dynamics",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "The implementation was seamless, and the support team went above and beyond. Our productivity increased significantly within the first month. Highly recommend for any serious business.",
    rating: 5,
    highlight: "45% productivity boost"
  },
  {
    name: "Lakshmi Priya",
    role: "Research Director",
    company: "Advanced Systems Lab",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    content: "The data security and compliance features exceed industry standards. Perfect for our research environment where data integrity is paramount. Outstanding professional solution.",
    rating: 5,
    highlight: "SOC 2 compliant"
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-32 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-transparent to-accent/10"></div>
      
      <div className="container mx-auto max-w-7xl relative">
        {/* Section Header */}
        <div className="text-center mb-20 fade-in">
          <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-6">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-muted-light">Client Success Stories</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            What <span className="gradient-text-accent">Industry Leaders</span> Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join the ranks of successful organizations that have transformed their operations with our platform.
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto mb-16">
          <div className="glass-card-elevated p-12 rounded-3xl relative overflow-hidden">
            {/* Quote Icon */}
            <Quote className="w-16 h-16 text-accent/20 absolute top-8 right-8" />
            
            {/* Testimonial Content */}
            <div className="relative z-10">
              <div className="flex gap-2 mb-8">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-warning text-warning" />
                ))}
              </div>

              <blockquote className="text-2xl md:text-3xl font-medium text-glass-foreground leading-relaxed mb-8">
                "{testimonials[currentIndex].content}"
              </blockquote>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <img 
                    src={testimonials[currentIndex].avatar}
                    alt={`${testimonials[currentIndex].name} profile picture`}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-primary/20"
                  />
                  <div>
                    <div className="font-semibold text-xl text-glass-foreground">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-primary font-medium">
                      {testimonials[currentIndex].role}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>

                <div className="glass-card px-4 py-2 rounded-full">
                  <span className="text-sm font-medium text-accent">
                    {testimonials[currentIndex].highlight}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center hover-scale"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass-card rounded-full flex items-center justify-center hover-scale"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center gap-3 mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-primary w-8' 
                  : 'bg-muted hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 fade-in-delayed">
          <div className="text-center glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text-accent mb-2">4.9</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text-accent mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Enterprise Clients</div>
          </div>
          <div className="text-center glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text-accent mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="text-center glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text-accent mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Expert Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;