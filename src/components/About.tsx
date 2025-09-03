import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Users, Award, Target, Zap, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results-Driven",
      description: "Every strategy is designed with measurable outcomes in mind. We focus on metrics that matter to your bottom line."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Partnership Approach",
      description: "We become an extension of your team, working closely with you to understand your business and achieve your goals."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Cutting-Edge Methods",
      description: "We stay ahead of industry trends and leverage the latest tools and technologies to maximize your marketing ROI."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Proven Excellence",
      description: "With over 500 successful client partnerships, our track record speaks for itself in delivering exceptional results."
    }
  ];

  const stats = [
    { number: "500+", label: "Clients Served" },
    { number: "$50M+", label: "Revenue Generated" },
    { number: "8+", label: "Years Experience" },
    { number: "98%", label: "Client Retention" }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div>
              <Badge variant="outline" className="mb-4 text-primary border-primary">
                About MarketPro
              </Badge>
              <h2 className="text-3xl lg:text-5xl mb-6">
                Your Growth Partner for
                <span className="block text-primary">Scalable Success</span>
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 2016, MarketPro has been helping ambitious businesses achieve extraordinary growth through data-driven marketing strategies. We specialize in working with B2B companies ready to scale from $100K to $10M+ in revenue.
                </p>
                <p>
                  Our team of certified marketing experts combines deep industry knowledge with cutting-edge technology to deliver campaigns that don't just look good—they drive real business results.
                </p>
                <p>
                  We've generated over $50 million in revenue for our clients and maintain a 98% client retention rate because we're committed to your long-term success, not just short-term gains.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Schedule Strategy Call
              </Button>
              <Button variant="outline" size="lg">
                Meet Our Team
              </Button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1716703742287-2b06c3c6d81a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjB0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NTY5MDQ1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="MarketPro team collaboration"
              className="w-full rounded-2xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-2xl lg:text-3xl mb-4">Why Choose MarketPro?</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Our core values drive everything we do and ensure your success is our top priority.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-2 hover:border-primary/20 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-lg flex-shrink-0">
                      {value.icon}
                    </div>
                    <div>
                      <h4 className="text-xl mb-2">{value.title}</h4>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Process Section */}
        <div className="mt-20 text-center bg-secondary/10 rounded-2xl p-12">
          <h3 className="text-2xl lg:text-3xl mb-6">Our Proven Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold">
                1
              </div>
              <h4 className="font-semibold">Audit & Analysis</h4>
              <p className="text-sm text-muted-foreground">Comprehensive review of your current marketing performance</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold">
                2
              </div>
              <h4 className="font-semibold">Strategy Development</h4>
              <p className="text-sm text-muted-foreground">Custom marketing strategy tailored to your business goals</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold">
                3
              </div>
              <h4 className="font-semibold">Implementation</h4>
              <p className="text-sm text-muted-foreground text-[14px]">Expert execution of campaigns across all channels</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto font-bold">
                4
              </div>
              <h4 className="font-semibold">Optimization</h4>
              <p className="text-sm text-muted-foreground">Continuous monitoring and optimization for maximum ROI</p>
            </div>
          </div>
          <Button size="lg" className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-4 text-lg group px-[160px] py-[16px]">
            Learn More About Our Process
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}