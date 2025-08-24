import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Mail, Users, Star, ArrowRight, Calendar, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const EarlyAccessSection = () => {
  const [formData, setFormData] = useState({
    email: "",
    company: "",
    role: "",
    teamSize: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.company) {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubmitted(true);
      setIsLoading(false);
      toast({
        title: "Welcome to our exclusive beta program!",
        description: "You'll receive priority access and special enterprise pricing.",
      });
      
      setFormData({ email: "", company: "", role: "", teamSize: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  const benefits = [
    {
      icon: Star,
      title: "Priority Access",
      description: "First to try new enterprise features"
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Direct line to our engineering team"
    },
    {
      icon: Calendar,
      title: "Custom Onboarding",
      description: "Personalized setup for your organization"
    },
    {
      icon: Clock,
      title: "Extended Trial",
      description: "90-day free trial instead of 30 days"
    }
  ];

  return (
    <section className="py-32 px-4 relative">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-3xl mx-4"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_70%)]"></div>
      
      <div className="container mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Form */}
          <div className="fade-in">
            <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-8">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-muted-light">Enterprise Beta Program</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join the <span className="gradient-text-accent">Professional</span> Revolution
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Be among the first enterprise customers to experience the future of mobile business solutions. 
              Get exclusive access, premium support, and special pricing.
            </p>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-glass-foreground">Business Email*</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="professional-input pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-glass-foreground">Company Name*</label>
                    <Input
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="professional-input"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-glass-foreground">Your Role</label>
                    <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                      <SelectTrigger className="professional-input">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-secondary border-glass-border">
                        <SelectItem value="ceo">CEO/Founder</SelectItem>
                        <SelectItem value="cto">CTO/VP Engineering</SelectItem>
                        <SelectItem value="product">Product Manager</SelectItem>
                        <SelectItem value="director">Director/Manager</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-glass-foreground">Team Size</label>
                    <Select value={formData.teamSize} onValueChange={(value) => setFormData({...formData, teamSize: value})}>
                      <SelectTrigger className="professional-input">
                        <SelectValue placeholder="Select team size" />
                      </SelectTrigger>
                      <SelectContent className="bg-background-secondary border-glass-border">
                        <SelectItem value="1-10">1-10 employees</SelectItem>
                        <SelectItem value="11-50">11-50 employees</SelectItem>
                        <SelectItem value="51-200">51-200 employees</SelectItem>
                        <SelectItem value="201-1000">201-1000 employees</SelectItem>
                        <SelectItem value="1000+">1000+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="hero-button w-full group"
                  disabled={!formData.email || !formData.company || isLoading}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Get Enterprise Access
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <div className="glass-card-elevated p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <CheckCircle className="w-8 h-8 text-success" />
                  <div>
                    <h3 className="text-xl font-semibold text-glass-foreground">Welcome aboard!</h3>
                    <p className="text-muted-foreground">You're now part of our exclusive enterprise beta.</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Our team will contact you within 24 hours to schedule your personalized onboarding session.
                </p>
              </div>
            )}

            <p className="text-sm text-muted-foreground mt-4">
              🔒 Enterprise-grade security. Your data is protected and never shared.
            </p>
          </div>

          {/* Right Column - Benefits */}
          <div className="fade-in-delayed">
            <div className="glass-card-elevated p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-8 gradient-text">
                Enterprise Beta Benefits
              </h3>
              
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-glass/50 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-glass-foreground mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-glass-border">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-success mb-1">$0</div>
                    <div className="text-sm text-muted-foreground">Setup Fee</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent mb-1">90</div>
                    <div className="text-sm text-muted-foreground">Day Trial</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarlyAccessSection;