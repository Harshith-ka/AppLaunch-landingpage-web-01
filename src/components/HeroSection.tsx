import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowRight, Bell, Play, Download, Shield, Zap } from "lucide-react";
import qrCodeImage from "@/assets/qr-code.png";
import AnimatedCounter from "./AnimatedCounter";

const HeroSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Enhanced Floating Background Orbs */}
      <div className="floating-orb w-80 h-80 top-16 left-16 opacity-8"></div>
      <div className="floating-orb-accent w-64 h-64 bottom-24 right-24 opacity-6" style={{ animationDelay: '2s' }}></div>
      <div className="floating-orb w-48 h-48 top-1/3 right-16 opacity-10" style={{ animationDelay: '4s' }}></div>
      <div className="floating-orb-accent w-32 h-32 bottom-1/2 left-32 opacity-12" style={{ animationDelay: '6s' }}></div>
      
      <div className="container mx-auto max-w-7xl text-center fade-in">
        <div className="space-y-12">
          {/* Enhanced Main Headline */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 glass-card px-6 py-3 rounded-full mb-6 fade-in-delayed">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-muted-light">Live Beta • 10K+ Users</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold leading-tight">
              The <span className="gradient-text">Professional</span>
              <br />
              <span className="gradient-text-accent">Mobile Revolution</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Experience enterprise-grade innovation with our revolutionary mobile platform. 
              Scan, download, and transform your business operations in seconds.
            </p>
          </div>

          {/* Enhanced QR Code and CTA Section */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-16 mt-20">
            {/* Enhanced QR Code */}
            <div className="qr-glow hover-scale-lg">
              <div className="glass-card-elevated p-10">
                <img 
                  src={qrCodeImage} 
                  alt="Download our professional app - QR Code" 
                  className="w-56 h-56 mx-auto rounded-2xl"
                />
                <div className="mt-6 space-y-2">
                  <p className="text-lg font-semibold text-glass-foreground">
                    Instant Professional Access
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Enterprise-grade security • iOS & Android
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="hero-button group">
                  Start Free Trial
                  <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <Button className="glass-button group">
                      <Play className="mr-2 h-4 w-4" />
                      Watch Demo
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl bg-background-secondary border-glass-border">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-center">Product Demo</DialogTitle>
                    </DialogHeader>
                    <div className="aspect-video bg-background-tertiary rounded-xl flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <Play className="w-16 h-16 mx-auto text-primary" />
                        <p className="text-muted-foreground">Demo video coming soon</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <Button className="secondary-button group w-full sm:w-auto">
                <Bell className="mr-2 h-4 w-4" />
                Get Early Access
              </Button>

              {/* Feature Highlights */}
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-light">
                  <Shield className="w-4 h-4 text-success" />
                  Enterprise Security
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-light">
                  <Zap className="w-4 h-4 text-warning" />
                  Lightning Fast
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-light">
                  <Download className="w-4 h-4 text-primary" />
                  Instant Setup
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Trust Indicators with Animated Counters */}
          <div className="mt-24 pt-12 border-t border-glass-border">
            <p className="text-lg text-muted-foreground mb-8 fade-in-delayed">
              Trusted by industry leaders worldwide
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 fade-in-delayed">
              <div className="text-center">
                <AnimatedCounter end={2000} suffix="+" className="text-3xl md:text-4xl" />
                <div className="text-sm text-muted-foreground mt-2">Active Users</div>
              </div>
              <div className="text-center">
                <AnimatedCounter end={99} suffix="%" className="text-3xl md:text-4xl" />
                <div className="text-sm text-muted-foreground mt-2">Uptime</div>
              </div>
              <div className="text-center">
                <AnimatedCounter end={150} suffix="+" className="text-3xl md:text-4xl" />
                <div className="text-sm text-muted-foreground mt-2">Enterprise Clients</div>
              </div>
              <div className="text-center">
                <AnimatedCounter end={4} suffix=".9★" className="text-3xl md:text-4xl" />
                <div className="text-sm text-muted-foreground mt-2">User Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;