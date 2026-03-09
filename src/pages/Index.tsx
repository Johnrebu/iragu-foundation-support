import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, School, Clock, ArrowRight, PenTool, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import GalleryMarquee from "@/components/GalleryMarquee";
import ScrollSection from "@/components/ScrollSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { blogPosts } from "@/data/blogPosts";
import logo from "@/assets/dalphina-logo.jpeg";
import { homePhotos } from "@/data/galleryPhotos";

const stats = [
  { icon: Clock, value: 6, suffix: "", label: "Days Program", note: "Tamil and English" },
  { icon: Users, value: 100000, suffix: "+", label: "Students Trained" },
  { icon: School, value: 50, suffix: "+", label: "Schools Covered" },
  { icon: BookOpen, value: 4, suffix: "", label: "S's Technique" },
];

const faqItems = [
  {
    question: "What is Dalphina Academy's Impressive Font+ program?",
    answer:
      "Impressive Font+ is Dalphina Academy's signature English cursive handwriting program designed to improve handwriting through structured daily practice.",
  },
  {
    question: "How long does the handwriting course take?",
    answer:
      "The core training is designed as a 6-day structured program with step-by-step progression from strokes to words and sentences.",
  },
  {
    question: "What is the 4S's Technique used in your classes?",
    answer:
      "Our 4S's Technique focuses on Slant, Size, Space, and Shape to build neat, readable, and consistent handwriting.",
  },
  {
    question: "What is the Tri-strokes method?",
    answer:
      "The Tri-strokes method breaks letter formation into entry strokes, body strokes, and exit strokes for smoother and more consistent writing flow.",
  },
  {
    question: "Is teacher training included with enrollment?",
    answer:
      "Yes. Free teacher training is included with the Impressive Font+ program as mentioned in our course details.",
  },
  {
    question: "How can I contact Dalphina Academy for enrollment?",
    answer:
      "You can contact us at +91 9600800691, email dalphinaacademy@gmail.com, or submit an enquiry from the Contact page.",
  },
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
      <section className="relative isolate overflow-hidden bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(215,88%,42%)_45%,hsl(197,84%,58%)_100%)] text-primary-foreground">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.25),transparent_30%),radial-gradient(circle_at_82%_8%,rgba(255,255,255,0.2),transparent_35%),radial-gradient(circle_at_50%_95%,rgba(255,205,92,0.24),transparent_30%)]" />
        <div className="container relative z-10 mx-auto grid min-h-[80vh] items-center gap-10 px-4 py-20 sm:px-6 md:min-h-[86vh] md:py-24 lg:grid-cols-2 lg:px-8">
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
              className="text-4xl font-extrabold leading-tight font-serif md:text-5xl lg:text-6xl xl:text-7xl"
            >
              Improve your
              <span className="block text-white/90">Handwriting</span>
              <span className="block text-white/90">in just 6 days</span>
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
            <p className="mt-3 text-2xl text-primary-foreground/95 font-calligraphy md:text-3xl">Where beautiful writing begins.</p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Link to="/contact" className="w-full sm:w-auto">
                <Button size="lg" className="h-11 w-full rounded-full bg-white px-8 text-primary shadow-xl hover:bg-white/90 sm:w-auto">
                  <PenTool size={18} />
                  Enquire Now
                </Button>
              </Link>
              <Link to="/courses" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 w-full rounded-full border-white/40 bg-white/10 px-8 text-white hover:bg-white/20 sm:w-auto"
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
            <Card className="border border-white/35 bg-white/15 shadow-2xl backdrop-blur-md">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <img src={logo} alt="Dalphina Academy" className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/35" />
                  <div>
                    <p className="text-sm uppercase tracking-widest text-white/70">Signature Program</p>
                    <h3 className="font-serif text-2xl font-extrabold text-white">Impressive Font+</h3>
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

      <ScrollSection className="bg-muted/60 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border border-border/70 bg-card/90 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-6 text-center">
                    <stat.icon className="mx-auto mb-3 text-primary" size={30} />
                    <p className="font-serif text-3xl font-extrabold text-foreground md:text-4xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                    {stat.note && <p className="mt-0.5 text-xs text-muted-foreground">{stat.note}</p>}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Our Signature Program</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Transform your handwriting with our structured and proven methodology.
            </p>
            <p className="mt-2 font-calligraphy-alt text-xl text-primary md:text-2xl">Simple method. Big transformation.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <Card className="mx-auto max-w-5xl overflow-hidden border border-border/70 bg-card/90 shadow-xl">
              <div className="grid lg:grid-cols-2">
                <div className="bg-[linear-gradient(150deg,hsl(var(--primary)),hsl(197,84%,58%))] p-8 text-primary-foreground md:p-10">
                  <h3 className="mb-2 font-serif text-3xl font-extrabold">Impressive Font+</h3>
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
                    <Button className="h-11 rounded-full bg-primary px-6 hover:bg-primary/90">
                      Learn More
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </div>
      </ScrollSection>

      <ScrollSection className="bg-muted/50 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Learning in Action</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Real classroom moments from our structured handwriting improvement sessions.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {homePhotos.slice(0, 3).map((photo, i) => (
              <motion.div
                key={photo}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
              >
                <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-sm">
                  <img src={photo} alt={`Dalphina Academy classroom session ${i + 1}`} className="h-56 w-full object-cover" />
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground">
                      Focused practice with guided correction and measurable improvement.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="relative overflow-hidden bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(215,88%,42%)_52%,hsl(197,84%,58%)_100%)] py-14 md:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.22),transparent_30%),radial-gradient(circle_at_78%_8%,rgba(255,255,255,0.2),transparent_28%)]" />
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="relative z-10"
          >
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              Ready to Transform Your Handwriting?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Join thousands of students who have already improved their handwriting with Dalphina Academy.
            </p>
            <p className="mt-2 font-calligraphy text-xl text-white md:text-2xl">Give your child a confident pen.</p>
            <Link to="/contact">
              <Button size="lg" className="mt-6 h-11 rounded-full bg-white px-10 text-primary shadow-lg hover:bg-white/90">
                Get Started Today
              </Button>
            </Link>
          </motion.div>
        </div>
      </ScrollSection>

      <ScrollSection className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Student Highlights</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Moments from our handwriting training sessions and student activities.
            </p>
          </motion.div>

          <GalleryMarquee photos={homePhotos} altPrefix="Dalphina Academy highlight" itemHeightClass="h-72 md:h-80" />
        </div>
      </ScrollSection>

      <ScrollSection className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">From Our Blog</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Handwriting insights for parents, students, and schools.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post, i) => (
              <motion.div
                key={post.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
              >
                <Card className="h-full border border-border/70 bg-card/90 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img src={post.coverImage} alt={post.coverAlt} className="h-44 w-full object-cover" />
                  <CardContent className="flex h-full flex-col p-6">
                    <h3 className="text-lg font-bold text-foreground">{post.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                    <Link to={`/blogs/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Read Article
                      <ArrowRight size={15} />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link to="/blogs">
              <Button variant="outline" className="h-11 rounded-full px-8">
                View All Blog Posts
              </Button>
            </Link>
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="bg-muted/50 py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mx-auto mb-10 max-w-3xl text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-3 text-muted-foreground">
              Quick answers about our handwriting programs, methods, and enrollment.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="mx-auto max-w-4xl rounded-2xl border border-border/70 bg-card/90 p-4 shadow-sm md:p-6"
          >
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </ScrollSection>
    </Layout>
  );
};

export default Index;
