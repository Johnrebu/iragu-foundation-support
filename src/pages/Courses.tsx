import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Settings, FileText, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import GalleryMarquee from "@/components/GalleryMarquee";
import ScrollSection from "@/components/ScrollSection";
import { coursePhotos } from "@/data/galleryPhotos";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const programSteps = [
  { step: "1", title: "Handwriting Test", description: "Assess current writing level and set improvement goals" },
  { step: "2", title: "Alphabets", description: "Master individual letter formation with Tri-strokes method" },
  { step: "3", title: "Words", description: "Connect letters into flowing, consistent words" },
  { step: "4", title: "Sentences", description: "Build speed while maintaining beautiful form" },
  { step: "5", title: "Improvement Sheet", description: "Track progress and celebrate transformation" },
];

const brochurePath = "/brochures/dalphina-academy-program.pdf";

const Courses = () => {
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
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-primary-foreground/85">Our Courses</p>
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">Impressive Font+</h1>
            <p className="mt-4 text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
              Our flagship English Cursive handwriting program designed to transform your writing in just 6 days.
            </p>
            <p className="mt-3 text-2xl text-primary-foreground/95 font-calligraphy md:text-3xl">A complete handwriting upgrade.</p>
          </motion.div>
        </div>
      </section>

      {/* Course Details */}
      <ScrollSection className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid max-w-5xl gap-8 lg:grid-cols-2 lg:gap-10 mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <h2 className="mb-6 text-3xl font-extrabold text-foreground">What You'll Learn</h2>
              <div className="space-y-4">
                {[
                  "6 days primary training with daily structured sessions",
                  "Free teacher's training included with every enrollment",
                  "Tri-strokes method for natural letter flow",
                  "The 4S's Technique: Slant, Size, Space, Shape",
                  "Personalized handwriting assessment & tracking",
                  "Practice materials and improvement worksheets",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-border/70 bg-card/90 p-3">
                    <CheckCircle className="text-accent mt-0.5 shrink-0" size={20} />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-xl border border-border/70 bg-card/90 p-4 shadow-sm">
                <Settings className="text-primary mt-0.5 shrink-0" size={20} />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Customizable:</strong> You can customize the program as per your school's or student's specific requirements.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <h2 className="mb-6 text-3xl font-extrabold text-foreground">The Tri-Strokes Method</h2>
              <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-lg">
                <div className="bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(197,84%,58%)_100%)] p-6 text-primary-foreground">
                  <h3 className="mb-2 text-xl font-extrabold">How It Works</h3>
                  <p className="text-primary-foreground/80 text-sm">Every letter is broken down into three fundamental stroke types</p>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      { name: "Entry Strokes", desc: "The starting movement that sets the angle" },
                      { name: "Body Strokes", desc: "The core shape that defines each letter" },
                      { name: "Exit Strokes", desc: "The connecting flow to the next letter" },
                    ].map((stroke, i) => (
                      <div key={stroke.name} className="flex items-start gap-3">
                        <span className="h-8 w-8 rounded-full bg-accent/15 text-accent flex items-center justify-center text-sm font-bold shrink-0">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">{stroke.name}</p>
                          <p className="text-sm text-muted-foreground">{stroke.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Program Visuals</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Snapshot highlights from real Impressive Font+ training sessions.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3 max-w-6xl mx-auto">
            {coursePhotos.slice(0, 3).map((photo, i) => (
              <motion.div
                key={photo}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-sm">
                  <img src={photo} alt={`Impressive Font plus session ${i + 1}`} className="h-56 w-full object-cover" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      {/* Program Structure */}
      <ScrollSection className="bg-muted/60 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Program Structure</h2>
            <p className="mt-3 text-muted-foreground">Your journey from current handwriting to impressive font</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {programSteps.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex gap-4 mb-6"
              >
                <div className="flex flex-col items-center">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shrink-0">
                    {step.step}
                  </div>
                  {i < programSteps.length - 1 && <div className="w-0.5 flex-1 bg-primary/20 mt-1" />}
                </div>
                <Card className="mb-0 flex-1 border border-border/70 bg-card/90 shadow-sm">
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      <ScrollSection className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="max-w-5xl mx-auto"
          >
            <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-lg">
              <div className="bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(197,84%,58%)_100%)] p-6 text-primary-foreground md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-primary-foreground/75 text-xs uppercase tracking-widest mb-2">Program PDF</p>
                    <h2 className="flex items-center gap-2 text-2xl font-extrabold md:text-3xl">
                      <FileText size={24} />
                      Dalphina Academy Brochure
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild variant="outline" className="h-10 rounded-full border-white/40 bg-white/10 text-white hover:bg-white/20">
                      <a href={brochurePath} target="_blank" rel="noopener noreferrer">
                        View PDF
                        <ExternalLink size={16} />
                      </a>
                    </Button>
                    <Button asChild className="h-10 rounded-full bg-white text-primary hover:bg-white/90">
                      <a href={brochurePath} download>
                        Download
                        <Download size={16} />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-0">
                <iframe
                  title="Dalphina Academy Program Brochure"
                  src={brochurePath}
                  className="w-full h-[600px]"
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </ScrollSection>

      {/* CTA */}
      <ScrollSection className="relative overflow-hidden bg-[linear-gradient(140deg,hsl(var(--primary))_0%,hsl(215,88%,42%)_52%,hsl(197,84%,58%)_100%)] py-14 text-center text-white md:py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.22),transparent_30%),radial-gradient(circle_at_78%_8%,rgba(255,255,255,0.2),transparent_28%)]" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">Start Your Transformation</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Enroll in Impressive Font+ today and see visible improvement in just 6 days.
          </p>
          <p className="mt-2 font-calligraphy-alt text-xl text-white md:text-2xl">Practice. Precision. Progress.</p>
          <Link to="/contact">
            <Button size="lg" className="mt-6 h-11 w-full rounded-full bg-white px-10 text-primary hover:bg-white/90 sm:w-auto">
              Enquire Now
              <ArrowRight size={16} />
            </Button>
          </Link>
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
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Workshop in Action</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Real classroom snapshots from our Impressive Font+ training flow.
            </p>
          </motion.div>

          <GalleryMarquee photos={coursePhotos} altPrefix="Handwriting workshop photo" itemHeightClass="h-64 md:h-80" />
        </div>
      </ScrollSection>
    </Layout>
  );
};

export default Courses;
