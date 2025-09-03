import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "CEO, TechFlow Solutions",
      company: "B2B SaaS",
      image: "https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU2ODkxNTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "MarketPro transformed our entire marketing approach. In just 6 months, we saw a 340% increase in qualified leads and our revenue grew by 450%. Their data-driven strategies and attention to detail are unmatched.",
      rating: 5,
      result: "340% more qualified leads"
    },
    {
      name: "Michael Rodriguez",
      title: "Founder, EcoCommerce",
      company: "E-commerce",
      image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1Njg0MDE1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "Working with MarketPro was the best investment we made. They completely restructured our ad campaigns and helped us achieve a 520% ROAS. Our customer acquisition costs dropped by 60% while sales doubled.",
      rating: 5,
      result: "520% ROAS increase"
    },
    {
      name: "David Park",
      title: "Managing Director, FinanceFirst",
      company: "Financial Services",
      image: "https://images.unsplash.com/photo-1742119971773-57e0131095b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0JTIwQ0VPfGVufDF8fHx8MTc1NjkwNDUxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "The team at MarketPro understands B2B marketing like no other agency we've worked with. They helped us build trust in our brand and increase client acquisition by 195%. Their strategic approach is exceptional.",
      rating: 5,
      result: "195% client growth"
    },
    {
      name: "Lisa Thompson",
      title: "VP Marketing, GrowthLabs",
      company: "B2B SaaS",
      image: "https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2ODkxNTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "MarketPro doesn't just execute campaigns - they become an extension of your team. Their insights and strategic guidance helped us scale from $2M to $8M ARR in 18 months. Absolutely incredible results.",
      rating: 5,
      result: "4x revenue growth"
    },
    {
      name: "James Wilson",
      title: "CEO, InnovateNow",
      company: "Technology",
      image: "https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8ZW58MXx8fHwxNzU2ODQwMTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "The ROI we've seen from MarketPro is outstanding. They helped us optimize our entire sales funnel and our conversion rate improved by 280%. Professional, responsive, and results-driven.",
      rating: 5,
      result: "280% conversion boost"
    },
    {
      name: "Amanda Foster",
      title: "Marketing Director, ScaleUp Inc",
      company: "B2B Services",
      image: "https://images.unsplash.com/photo-1610387694365-19fafcc86d86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHx8fGVufDF8fHx8MTc1Njg5MTU4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      testimonial: "What sets MarketPro apart is their commitment to understanding your business. They developed a comprehensive marketing strategy that aligned perfectly with our goals and delivered measurable results every month.",
      rating: 5,
      result: "180% lead quality improvement"
    }
  ];

  return (
    <section className="py-20 px-4 bg-secondary/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Client Testimonials
          </Badge>
          <h2 className="text-3xl lg:text-5xl mb-6">
            What Our Clients Say About Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. See what business leaders are saying about their experience working with MarketPro.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Happy Clients</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-muted-foreground">Client Retention</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">250%</div>
            <div className="text-muted-foreground">Avg ROI Increase</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative overflow-hidden border-2 hover:border-primary/20 transition-all duration-300">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-12 h-12" />
                </div>

                {/* Rating */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.testimonial}"
                </p>

                {/* Result Badge */}
                <Badge variant="secondary" className="mb-4 text-primary">
                  {testimonial.result}
                </Badge>

                {/* Client Info */}
                <div className="flex items-center space-x-3">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.title}</div>
                    <div className="text-xs text-primary">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Proof */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Trusted by leading companies across industries
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["TechFlow", "EcoCommerce", "FinanceFirst", "GrowthLabs", "InnovateNow", "ScaleUp"].map((company, index) => (
              <div key={index} className="px-4 py-2 border border-border rounded-lg">
                <span className="font-semibold">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}