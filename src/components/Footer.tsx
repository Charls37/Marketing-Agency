import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin,
  ArrowRight
} from "lucide-react";

export function Footer() {
  const footerLinks = {
    Services: [
      "SEO & Content Marketing",
      "Paid Advertising (PPC)",
      "Email Marketing",
      "Social Media Marketing",
      "Marketing Analytics",
      "Strategy Consulting"
    ],
    Resources: [
      "Case Studies",
      "Marketing Blog",
      "Free Templates",
      "ROI Calculator",
      "Industry Reports",
      "Webinars"
    ],
    Company: [
      "About Us",
      "Our Team",
      "Careers",
      "Press Kit",
      "Contact",
      "Privacy Policy"
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/20">
        <div className="container mx-auto max-w-6xl px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl mb-4">
                Stay Ahead of the Competition
              </h3>
              <p className="text-lg opacity-90">
                Get weekly marketing insights, case studies, and growth strategies delivered to your inbox.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg text-foreground bg-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary-foreground"
                />
                <Button variant="secondary" className="px-6">
                  Subscribe
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
              <p className="text-sm opacity-75">
                Join 10,000+ marketers. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-foreground text-primary rounded-lg flex items-center justify-center">
                <span className="font-bold">M</span>
              </div>
              <span className="text-xl font-bold">MarketPro</span>
            </div>
            
            <p className="opacity-90 max-w-md">
              We help ambitious B2B companies scale from $100K to $10M+ with proven marketing strategies that deliver measurable ROI.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4" />
                <span>hello@marketpro.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4" />
                <span>123 Business Ave, Suite 100, New York, NY 10001</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h4 className="font-semibold text-lg">{title}</h4>
              <div className="space-y-3">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block opacity-90 hover:opacity-100 hover:underline transition-opacity"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-primary-foreground/20" />

      {/* Bottom Footer */}
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm opacity-90">
            <span>© 2025 MarketPro. All rights reserved.</span>
            <div className="flex space-x-6">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
              <a href="#" className="hover:underline">Cookie Policy</a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm opacity-90">
            <span>🏆 Certified Google & Meta Partners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}