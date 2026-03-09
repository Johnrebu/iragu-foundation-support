import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import logo from "@/assets/dalphina-logo.jpeg";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(215,88%,42%)_52%,hsl(197,84%,58%)_100%)] text-primary-foreground">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_12%,rgba(255,255,255,0.2),transparent_36%),radial-gradient(circle_at_88%_0%,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(255,205,92,0.22),transparent_30%)]" />
      <div className="container relative z-10 mx-auto px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="md:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <img src={logo} alt="Dalphina Academy" className="h-11 w-11 rounded-2xl object-cover ring-2 ring-white/20" />
              <span className="font-kids text-xl font-bold">Dalphina Academy</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/85">
              Improve your handwriting in just 6 days with our proven 4S's Technique.
              Put Pen to Papers - transform your writing today.
            </p>
            <p className="mt-3 text-2xl text-white/95 font-calligraphy md:text-3xl">Write bright. Write right.</p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-extrabold">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/courses", label: "Courses" },
                { to: "/blogs", label: "Blog" },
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
            <h3 className="mb-4 text-lg font-extrabold">Contact Us</h3>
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
              <div className="pt-1">
                <p className="mb-2 text-sm font-semibold text-primary-foreground">Follow Us</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.facebook.com/profile.php?id=61559602059947"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="inline-flex items-center gap-2 transition-colors hover:text-primary-foreground"
                  >
                    <Facebook size={16} className="shrink-0" />
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/dalphinaacademy?igsh=ajIwNDdrdjExeGF4"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center gap-2 transition-colors hover:text-primary-foreground"
                  >
                    <Instagram size={16} className="shrink-0" />
                    Instagram
                  </a>
                </div>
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
