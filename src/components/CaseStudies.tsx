import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ArrowRight, TrendingUp, DollarSign, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function CaseStudies() {
  const caseStudies = [
    {
      company: "TechFlow Solutions",
      industry: "B2B SaaS",
      image: "https://images.unsplash.com/photo-1665360755361-d8cd03c82b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwc3RhcnR1cCUyMG9mZmljZSUyMHRlYW18ZW58MXx8fHwxNzU2OTA0NDg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      challenge: "Low lead quality and poor conversion rates",
      solution: "Implemented comprehensive SEO strategy, optimized landing pages, and created targeted content campaigns",
      results: [
        { metric: "Lead Quality", value: "+340%", icon: <Users className="w-4 h-4" /> },
        { metric: "Organic Traffic", value: "+285%", icon: <TrendingUp className="w-4 h-4" /> },
        { metric: "Revenue Growth", value: "+450%", icon: <DollarSign className="w-4 h-4" /> }
      ],
      timeline: "6 months"
    },
    {
      company: "EcoCommerce",
      industry: "E-commerce",
      image: "https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBvbmxpbmUlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NTY4MjY3OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      challenge: "High customer acquisition costs and low ROAS",
      solution: "Restructured PPC campaigns, implemented email automation, and optimized product pages for conversions",
      results: [
        { metric: "ROAS", value: "+520%", icon: <DollarSign className="w-4 h-4" /> },
        { metric: "Conversion Rate", value: "+180%", icon: <TrendingUp className="w-4 h-4" /> },
        { metric: "Customer LTV", value: "+230%", icon: <Users className="w-4 h-4" /> }
      ],
      timeline: "4 months"
    },
    {
      company: "FinanceFirst",
      industry: "Financial Services",
      image: "https://images.unsplash.com/photo-1730382624709-81e52dd294d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2ODk3NDg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      challenge: "Limited online presence and trust issues",
      solution: "Developed thought leadership content, implemented social proof strategies, and created educational campaigns",
      results: [
        { metric: "Brand Awareness", value: "+380%", icon: <TrendingUp className="w-4 h-4" /> },
        { metric: "Lead Generation", value: "+270%", icon: <Users className="w-4 h-4" /> },
        { metric: "Client Acquisition", value: "+195%", icon: <DollarSign className="w-4 h-4" /> }
      ],
      timeline: "8 months"
    }
  ];

  return (
    <section id="case-studies" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Case Studies
          </Badge>
          <h2 className="text-3xl lg:text-5xl mb-6">
            Real Results for Real Businesses
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how we've helped companies like yours achieve extraordinary growth with our proven marketing strategies.
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={study.image}
                      alt={`${study.company} case study`}
                      className="w-full h-full object-cover min-h-[300px] lg:min-h-[400px]"
                    />
                    <div className="absolute inset-0 bg-primary/10"></div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="space-y-6">
                      <div>
                        <Badge variant="secondary" className="mb-3">
                          {study.industry}
                        </Badge>
                        <h3 className="text-2xl mb-2">{study.company}</h3>
                        <p className="text-muted-foreground mb-4">
                          <span className="font-semibold">Challenge:</span> {study.challenge}
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-semibold">Solution:</span> {study.solution}
                        </p>
                      </div>

                      {/* Results */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">Results in {study.timeline}:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {study.results.map((result, idx) => (
                            <div key={idx} className="bg-secondary/20 rounded-lg p-4 text-center">
                              <div className="flex justify-center mb-2 text-primary">
                                {result.icon}
                              </div>
                              <div className="text-2xl font-bold text-primary mb-1">
                                {result.value}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {result.metric}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 group">
                        Read Full Case Study
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl mb-4">Want Results Like These?</h3>
          <p className="text-muted-foreground mb-6">
            Let's discuss how we can help your business achieve similar growth.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Schedule Your Strategy Session
          </Button>
        </div>
      </div>
    </section>
  );
}