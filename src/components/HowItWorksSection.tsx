import { QrCode, Download, Play } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    step: "01",
    title: "Scan QR Code",
    description: "Use your phone's camera to scan the QR code displayed on our website or marketing materials."
  },
  {
    icon: Download,
    step: "02", 
    title: "Instant Download",
    description: "Get redirected to your device's app store for a secure, one-tap installation process."
  },
  {
    icon: Play,
    step: "03",
    title: "Start Using",
    description: "Launch the app and begin your journey with our intuitive onboarding and instant access."
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 px-4 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl mx-4"></div>
      
      <div className="container mx-auto max-w-6xl relative">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in three simple steps. No complex registration, no waiting time.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="text-center fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Step Number */}
              <div className="relative mb-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-2xl font-bold text-primary-foreground mb-4">
                  {step.step}
                </div>
                
                {/* Connecting Line (hidden on last step) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
                )}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 p-4 glass-card rounded-2xl">
                <step.icon className="w-full h-full text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-semibold mb-4 text-glass-foreground">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 fade-in">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to experience the future?
          </p>
          <div className="inline-flex items-center gap-4 glass-card p-6 rounded-2xl">
            <QrCode className="w-8 h-8 text-primary" />
            <span className="text-lg font-medium">Scan the QR code above to get started!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;