import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, School, Clock, ArrowRight, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";

const stats = [
  { icon: Clock, value: "6", label: "Day Program", suffix: "" },
  { icon: Users, value: "1000+", label: "Students Trained", suffix: "" },
  { icon: School, value: "50+", label: "Schools Covered", suffix: "" },
  { icon: BookOpen, value: "4", label: "S's Technique", suffix: "" },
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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent min-h-[85vh] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(330,75%,55%,0.15),transparent_60%)]" />
        <div className="container mx-auto px-4 md:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-primary-foreground/80 text-sm font-semibold uppercase tracking-widest mb-4"
            >
              Put Pen to Papers
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight font-serif"
            >
              Improve your{" "}
              <span className="text-accent-foreground drop-shadow-sm">Handwriting</span>{" "}
              in just <span className="underline decoration-accent decoration-4 underline-offset-8">6 days</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-primary-foreground/85 max-w-xl leading-relaxed"
            >
              Master beautiful handwriting with our scientifically designed Impressive Font+ program, 
              powered by the 4S's Technique — Slant, Size, Space & Shape.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-base px-8 shadow-lg">
                  <PenTool size={18} />
                  Enquire Now
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8">
                  Explore Courses
                  <ArrowRight size={18} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="text-center border-none shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6 pb-6">
                    <stat.icon className="mx-auto mb-3 text-accent" size={32} />
                    <p className="text-3xl md:text-4xl font-bold text-primary font-serif">{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-serif">Our Signature Program</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Transform your handwriting with our structured and proven methodology
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <Card className="max-w-4xl mx-auto overflow-hidden border-none shadow-xl">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-primary to-accent p-8 md:p-10 text-primary-foreground flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold font-serif mb-2">Impressive Font+</h3>
                  <p className="text-primary-foreground/70 text-sm uppercase tracking-wider mb-4">English Cursive Handwriting</p>
                  <p className="text-primary-foreground/85 leading-relaxed">
                    A comprehensive 6-day program that takes students from basic strokes to beautiful, 
                    consistent cursive handwriting using our Tri-strokes method.
                  </p>
                </div>
                <CardContent className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="space-y-4">
                    {[
                      "6-day structured training",
                      "Free teacher's training included",
                      "Tri-strokes methodology",
                      "Personalized improvement tracking",
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-accent shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/courses" className="mt-6 inline-block">
                    <Button className="bg-primary hover:bg-primary/90">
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

      {/* CTA Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground font-serif">
              Ready to Transform Your Handwriting?
            </h2>
            <p className="mt-3 text-accent-foreground/80 max-w-xl mx-auto">
              Join thousands of students who have already improved their handwriting with Dalphina Academy.
            </p>
            <Link to="/contact">
              <Button size="lg" className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground text-base px-10 shadow-lg">
                Get Started Today
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
