import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, School, Clock, ArrowRight, PenTool, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import logo from "@/assets/dalphina-logo.jpeg";
import { homePhotos } from "@/data/galleryPhotos";

const stats = [
  { icon: Clock, value: "6 Days Tamil and English", label: "Program" },
  { icon: Users, value: "100000+", label: "Students Trained" },
  { icon: School, value: "50+", label: "Schools Covered" },
  { icon: BookOpen, value: "4", label: "S's Technique" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <Layout>
      <section className="relative isolate overflow-hidden bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(220,70%,33%)_45%,hsl(var(--accent))_100%)] text-primary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(330,90%,65%,0.2),transparent_30%),radial-gradient(circle_at_80%_10%,hsl(210,95%,70%,0.18),transparent_35%)]" />
        <div className="container relative z-10 mx-auto grid min-h-[86vh] items-center gap-10 px-4 py-20 md:px-8 lg:grid-cols-2">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <Sparkles size={14} />
              Put Pen to Papers
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl font-bold leading-tight font-serif md:text-6xl lg:text-7xl"
            >
              Improve your
              <span className="block text-white/90">Handwriting</span>
              <span className="block text-accent-foreground/95">in just 6 days</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85"
            >
              Master beautiful handwriting with our scientifically designed Impressive Font+ program,
              powered by the 4S's Technique - Slant, Size, Space and Shape.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Link to="/contact">
                <Button size="lg" className="rounded-full bg-white px-8 text-primary shadow-xl hover:bg-white/90">
                  <PenTool size={18} />
                  Enquire Now
                </Button>
              </Link>
              <Link to="/courses">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/40 bg-white/10 px-8 text-white hover:bg-white/20"
                >
                  Explore Courses
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mx-auto w-full max-w-md"
          >
            <Card className="border-white/20 bg-white/10 shadow-2xl backdrop-blur">
              <CardContent className="p-8">
                <div className="flex items-center gap-4">
                  <img src={logo} alt="Dalphina Academy" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/35" />
                  <div>
                    <p className="text-sm uppercase tracking-widest text-white/70">Signature Program</p>
                    <h3 className="font-serif text-2xl font-bold text-white">Impressive Font+</h3>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    "6 days structured training",
                    "Tri-strokes methodology",
                    "Personalized improvement tracking",
                    "Free teacher training included",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/90">
                      <CheckCircle2 size={16} className="text-white" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="bg-muted/60 py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border-primary/10 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-6 text-center">
                    <stat.icon className="mx-auto mb-3 text-primary" size={30} />
                    <p className="font-serif text-3xl font-bold text-foreground md:text-4xl">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Our Signature Program</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Transform your handwriting with our structured and proven methodology.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <Card className="mx-auto max-w-5xl overflow-hidden border-primary/10 shadow-xl">
              <div className="grid md:grid-cols-2">
                <div className="bg-[linear-gradient(150deg,hsl(var(--primary)),hsl(var(--accent)))] p-8 text-primary-foreground md:p-10">
                  <h3 className="mb-2 font-serif text-3xl font-bold">Impressive Font+</h3>
                  <p className="mb-4 text-sm uppercase tracking-wider text-primary-foreground/70">English Cursive Handwriting</p>
                  <p className="leading-relaxed text-primary-foreground/90">
                    A comprehensive 6 days program that takes students from basic strokes to beautiful,
                    consistent cursive handwriting using our Tri-strokes method.
                  </p>
                </div>
                <CardContent className="flex flex-col justify-center p-8 md:p-10">
                  <div className="space-y-4">
                    {[
                      "6 days structured training",
                      "Free teacher's training included",
                      "Tri-strokes methodology",
                      "Personalized improvement tracking",
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/courses" className="mt-7 inline-block">
                    <Button className="rounded-full bg-primary px-6 hover:bg-primary/90">
                      Learn More
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="bg-accent py-16">
        <div className="container mx-auto px-4 text-center md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="font-serif text-3xl font-bold text-accent-foreground md:text-4xl">
              Ready to Transform Your Handwriting?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-accent-foreground/80">
              Join thousands of students who have already improved their handwriting with Dalphina Academy.
            </p>
            <Link to="/contact">
              <Button size="lg" className="mt-6 rounded-full bg-primary px-10 text-primary-foreground shadow-lg hover:bg-primary/90">
                Get Started Today
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Student Highlights</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Moments from our handwriting training sessions and student activities.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {homePhotos.map((photo, i) => (
              <motion.div
                key={photo}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="overflow-hidden rounded-2xl shadow-md"
              >
                <motion.img
                  src={photo}
                  alt={`Dalphina Academy highlight ${i + 1}`}
                  className="h-48 w-full object-cover md:h-56"
                  animate={{
                    x: [0, i % 2 === 0 ? -18 : 18, 0],
                    scale: [1, 1.03, 1],
                  }}
                  transition={{
                    duration: 5 + (i % 3),
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                    delay: i * 0.35,
                  }}
                  whileHover={{ scale: 1.06 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
