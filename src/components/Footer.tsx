import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/dalphina-logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Dalphina Academy" className="h-10 w-10 rounded-full object-cover" />
              <span className="text-xl font-bold font-serif">Dalphina Academy</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Improve your handwriting in just 6 days with our proven 4S's Technique. 
              Put Pen to Papers — transform your writing today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/courses", label: "Courses" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-primary-foreground/80 hover:text-primary-foreground text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href="tel:+919600800691" className="hover:text-primary-foreground transition-colors">
                  +91 9600800691
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a href="mailto:dalphinaacademy@gmail.com" className="hover:text-primary-foreground transition-colors">
                  dalphinaacademy@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Dalphina Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
