import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  Search, 
  Target, 
  BarChart3, 
  Mail, 
  Megaphone, 
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export function Services() {
  const services = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO & Content Marketing",
      description: "Dominate search results and drive organic traffic",
      benefits: [
        "3x more organic traffic in 6 months",
        "High-converting content strategy",
        "Technical SEO optimization"
      ],
      results: "Average 180% traffic increase"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Paid Advertising (PPC)",
      description: "Maximize ROI with data-driven ad campaigns",
      benefits: [
        "Google & Meta Ads management",
        "Advanced audience targeting",
        "Continuous optimization"
      ],
      results: "Average 4.2x ROAS"
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Email Marketing & Automation",
      description: "Convert leads into customers with nurture sequences",
      benefits: [
        "Automated drip campaigns",
        "Segmented audience targeting",
        "A/B tested email templates"
      ],
      results: "Average 25% conversion rate"
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Social Media Marketing",
      description: "Build brand awareness and engage your audience",
      benefits: [
        "Content creation & strategy",
        "Community management",
        "Influencer partnerships"
      ],
      results: "Average 200% engagement boost"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Marketing Analytics & CRO",
      description: "Optimize conversions with data-driven insights",
      benefits: [
        "Conversion funnel analysis",
        "A/B testing & optimization",
        "Custom dashboard reporting"
      ],
      results: "Average 40% conversion increase"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Marketing Strategy & Consulting",
      description: "Develop winning strategies for sustainable growth",
      benefits: [
        "Comprehensive marketing audit",
        "Growth strategy development",
        "Ongoing strategic guidance"
      ],
      results: "Average 3x revenue growth"
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-6">
            Marketing Services That Drive
            <span className="block text-primary">Real Business Growth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive marketing solutions are designed to scale your business at every stage of growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {service.icon}
                  </div>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="text-sm text-primary font-semibold mb-3">
                    {service.results}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary text-primary-foreground rounded-2xl p-8">
          <h3 className="text-2xl mb-4">Ready to Accelerate Your Growth?</h3>
          <p className="text-lg opacity-90 mb-6">
            Get a custom marketing strategy designed for your business goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Schedule Strategy Call
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              View Our Process
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}