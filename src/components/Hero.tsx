import { Button } from "./ui/button";
import { ArrowRight, Star, TrendingUp, Users, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-8">
            {/* Social Proof Badge */}
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm">Trusted by 500+ businesses</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl tracking-tight">
                Generate 3x More Leads with
                <span className="block text-primary">Data-Driven Marketing</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                We help B2B companies scale from $100K to $10M+ with proven marketing strategies that deliver measurable ROI.
              </p>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2 text-sm">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>3x Lead Growth</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Zap className="w-4 h-4 text-primary" />
                <span>60-Day Results</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Users className="w-4 h-4 text-primary" />
                <span>Expert Team</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 group">
                Get Free Marketing Audit
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Case Studies
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div>
                <div className="font-semibold text-foreground text-lg">$50M+</div>
                <div>Revenue Generated</div>
              </div>
              <div>
                <div className="font-semibold text-foreground text-lg">250%</div>
                <div>Avg ROI Increase</div>
              </div>
              <div>
                <div className="font-semibold text-foreground text-lg">500+</div>
                <div>Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual/Form */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl mb-2">Get Your Free Marketing Audit</h3>
                <p className="text-muted-foreground">Discover your biggest growth opportunities in 15 minutes</p>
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
                  placeholder="Business Email"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <select className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Monthly Marketing Budget</option>
                  <option>$5K - $10K</option>
                  <option>$10K - $25K</option>
                  <option>$25K - $50K</option>
                  <option>$50K+</option>
                </select>
                <Button className="w-full bg-primary hover:bg-primary/90 py-3">
                  Get My Free Audit
                </Button>
              </form>
              
              <p className="text-xs text-muted-foreground text-center">
                100% free. No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}