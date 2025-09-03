import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  Clock,
  CheckCircle,
  MessageSquare,
  Video
} from "lucide-react";

export function Contact() {
  const contactMethods = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Schedule a Strategy Call",
      description: "Book a 30-minute consultation to discuss your marketing goals",
      action: "Schedule Call",
      popular: true
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Live Chat Support",
      description: "Get instant answers to your questions from our team",
      action: "Start Chat",
      popular: false
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      description: "Send us a detailed message about your project",
      action: "Send Email",
      popular: false
    }
  ];

  const benefits = [
    "Free 30-minute strategy consultation",
    "Custom marketing plan recommendations", 
    "No obligation, no pressure sales",
    "Immediate actionable insights"
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-secondary/10 to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Get Started
          </Badge>
          <h2 className="text-3xl lg:text-5xl mb-6">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Let's discuss how we can help your business achieve its marketing goals. Choose the contact method that works best for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <Card key={index} className={`relative overflow-hidden border-2 hover:border-primary/20 transition-all duration-300 ${method.popular ? 'border-primary/40' : ''}`}>
              {method.popular && (
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center">
                <div className="mx-auto p-4 bg-primary/10 text-primary rounded-full w-fit mb-4">
                  {method.icon}
                </div>
                <CardTitle className="text-xl">{method.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-muted-foreground">{method.description}</p>
                <Button className={`w-full ${method.popular ? 'bg-primary hover:bg-primary/90' : ''}`} variant={method.popular ? 'default' : 'outline'}>
                  {method.action}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Get Your Free Marketing Consultation</CardTitle>
              <p className="text-muted-foreground">
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name *"
                    className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name *"
                    className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Business Email *"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="text"
                  placeholder="Company Name *"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Monthly Budget</option>
                    <option>$5K - $10K</option>
                    <option>$10K - $25K</option>
                    <option>$25K - $50K</option>
                    <option>$50K+</option>
                  </select>
                  <select className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>Company Size</option>
                    <option>1-10 employees</option>
                    <option>11-50 employees</option>
                    <option>51-200 employees</option>
                    <option>200+ employees</option>
                  </select>
                </div>
                <textarea
                  placeholder="Tell us about your marketing goals and challenges..."
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                ></textarea>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input type="checkbox" id="newsletter" className="mt-1" />
                    <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                      I'd like to receive marketing insights and case studies via email
                    </label>
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90 py-3">
                    Get My Free Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </form>
              
              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy. We'll never share your information.
              </p>
            </CardContent>
          </Card>

          {/* Benefits & Contact Info */}
          <div className="space-y-8">
            {/* What You Get */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>What You Get</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-muted-foreground">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">hello@marketpro.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-semibold">Office</div>
                    <div className="text-muted-foreground">123 Business Ave, Suite 100<br />New York, NY 10001</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-semibold">Hours</div>
                    <div className="text-muted-foreground">Mon-Fri: 9AM-6PM EST</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <div className="bg-primary text-primary-foreground rounded-lg p-6 text-center">
              <Video className="w-8 h-8 mx-auto mb-3" />
              <h3 className="text-lg mb-2">Need Immediate Help?</h3>
              <p className="text-sm opacity-90 mb-4">
                Schedule an emergency consultation for urgent marketing issues.
              </p>
              <Button variant="secondary" size="sm">
                Book Emergency Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}