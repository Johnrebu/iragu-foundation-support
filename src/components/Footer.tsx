import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/dalphina-logo.jpeg";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,hsl(330,75%,60%,0.18),transparent_40%),radial-gradient(circle_at_90%_0%,hsl(220,75%,60%,0.2),transparent_35%)]" />
      <div className="container relative z-10 mx-auto px-4 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src={logo} alt="Dalphina Academy" className="h-11 w-11 rounded-2xl object-cover ring-2 ring-white/20" />
              <span className="text-xl font-bold font-serif">Dalphina Academy</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/85">
              Improve your handwriting in just 6 days with our proven 4S's Technique.
              Put Pen to Papers - transform your writing today.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Quick Links</h3>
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
                  className="w-fit text-sm text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Contact Us</h3>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>54, Kamachi Amman Near, 1st Annasalai, Devakottai, Sivagangai-630 302</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <a href="tel:+919600800691" className="transition-colors hover:text-primary-foreground">
                  +91 9600800691
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <a href="mailto:dalphinaacademy@gmail.com" className="transition-colors hover:text-primary-foreground">
                  dalphinaacademy@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/65">
          &copy; {new Date().getFullYear()} Dalphina Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
