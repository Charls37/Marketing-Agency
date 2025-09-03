import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { CheckCircle, Download, ArrowRight } from "lucide-react";

export function LeadMagnet() {
  const benefits = [
    "30+ proven marketing strategies that drive results",
    "ROI calculation frameworks and templates",
    "Budget allocation guides for maximum impact",
    "Campaign optimization checklists",
    "Industry-specific case studies and benchmarks"
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
      <div className="container mx-auto max-w-4xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-primary-foreground/10 px-4 py-2 rounded-full">
              <Download className="w-4 h-4" />
              <span className="text-sm">Free Download</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl">
              Get Your Free Marketing Strategy Playbook
            </h2>
            
            <p className="text-lg opacity-90">
              Download our comprehensive 50-page playbook that reveals the exact strategies we use to help businesses grow by 3x or more.
            </p>

            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="text-sm opacity-75">
              ⭐ Rated 4.9/5 by 1,000+ marketers
            </div>
          </div>

          {/* Right Column - Form */}
          <Card className="bg-background text-foreground shadow-xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl mb-2">Download Your Free Playbook</h3>
                  <p className="text-muted-foreground">Enter your details to get instant access</p>
                </div>
                
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Work Email"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Company Size</option>
                    <option>1-10 employees</option>
                    <option>11-50 employees</option>
                    <option>51-200 employees</option>
                    <option>200+ employees</option>
                  </select>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90 py-3 group">
                    <Download className="w-4 h-4 mr-2" />
                    Download Free Playbook
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
                
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    No spam. Unsubscribe anytime. We respect your privacy.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}