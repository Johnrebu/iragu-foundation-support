import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import GalleryMarquee from "@/components/GalleryMarquee";
import ScrollSection from "@/components/ScrollSection";
import { contactPhotos } from "@/data/galleryPhotos";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const whatsappNumber = "919600800691";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = [
      "Hello Dalphina Academy,",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "Not provided"}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    toast({
      title: "Opening WhatsApp",
      description: "Please send the prefilled message in WhatsApp to complete your enquiry.",
    });

    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 py-20 text-primary-foreground md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.35),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.24),transparent_30%),radial-gradient(circle_at_50%_95%,rgba(255,207,92,0.3),transparent_28%)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-3xl"
          >
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-primary-foreground/85">Get In Touch</p>
            <h1 className="font-kids text-4xl font-extrabold md:text-5xl lg:text-6xl">Contact Us</h1>
            <p className="mt-4 text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
              Have questions about our programs? We'd love to hear from you.
            </p>
            <p className="mt-3 text-2xl text-primary-foreground/95 font-calligraphy-alt md:text-3xl">Let your child write beautifully.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <ScrollSection className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid max-w-5xl gap-8 lg:grid-cols-2 lg:gap-10 mx-auto">
            {/* Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <Card className="border border-border/70 bg-card/90 shadow-xl backdrop-blur-sm">
                <CardContent className="p-6 md:p-8">
                  <h2 className="mb-2 text-2xl font-extrabold text-foreground">Send us a Message</h2>
                  <p className="mb-6 font-calligraphy text-xl text-primary md:text-2xl">We reply quickly on WhatsApp.</p>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="font-kids">Full Name</Label>
                      <Input
                        id="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        required
                        className="mt-1 border-border/70 bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="font-kids">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        required
                        className="mt-1 border-border/70 bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="font-kids">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXXXXXXX"
                        className="mt-1 border-border/70 bg-background"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="font-kids">Message</Label>
                      <Textarea
                        id="message"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your requirements..."
                        rows={4}
                        required
                        className="mt-1 border-border/70 bg-background"
                      />
                    </div>
                    <Button type="submit" className="h-11 w-full rounded-xl bg-primary text-primary-foreground shadow-md transition-transform hover:scale-[1.01] hover:bg-primary/90">
                      <Send size={16} />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Info + Map */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="space-y-6"
            >
              <div>
                <h2 className="mb-6 text-2xl font-extrabold text-foreground">Contact Information</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-kids text-lg font-bold text-foreground">Address</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        54, Kamachi Amman Near, 1st Annasalai,<br />
                        Devakottai, Sivagangai-630 302
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-kids text-lg font-bold text-foreground">Phone</p>
                      <a href="tel:+919600800691" className="text-sm text-muted-foreground hover:text-primary transition-colors mt-1 block">
                        +91 9600800691
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="font-kids text-lg font-bold text-foreground">Email</p>
                      <a href="mailto:dalphinaacademy@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors mt-1 block">
                        dalphinaacademy@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-xl backdrop-blur-sm">
                <iframe
                  title="Dalphina Academy Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.8!2d78.8833!3d9.9478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTYnNTIuMSJOIDc4wrA1Myc0Mi4xIkU!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="250"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full block"
                />
              </Card>
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Academy Environment</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              A quick preview of our learning atmosphere and student engagement.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3 max-w-6xl mx-auto">
            {contactPhotos.slice(0, 3).map((photo, i) => (
              <motion.div
                key={photo}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-sm">
                  <img src={photo} alt={`Dalphina Academy contact location photo ${i + 1}`} className="h-56 w-full object-cover" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="pb-16 md:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Visit Us</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              A quick look at our academy environment and student engagement.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <GalleryMarquee photos={contactPhotos} altPrefix="Dalphina Academy contact gallery" itemHeightClass="h-64 md:h-80" />
          </div>
        </div>
      </ScrollSection>
    </Layout>
  );
};

export default Contact;
