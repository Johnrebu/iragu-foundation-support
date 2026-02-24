import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Settings, FileText, ExternalLink, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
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
      <section className="bg-gradient-to-br from-primary to-accent py-20 text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-3">Our Courses</p>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Impressive Font+</h1>
            <p className="mt-4 text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
              Our flagship English Cursive handwriting program designed to transform your writing in just 6 days.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Course Details */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <h2 className="text-3xl font-bold font-serif text-foreground mb-6">What You'll Learn</h2>
              <div className="space-y-4">
                {[
                  "6 days primary training with daily structured sessions",
                  "Free teacher's training included with every enrollment",
                  "Tri-strokes method for natural letter flow",
                  "The 4S's Technique: Slant, Size, Space, Shape",
                  "Personalized handwriting assessment & tracking",
                  "Practice materials and improvement worksheets",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="text-accent mt-0.5 shrink-0" size={20} />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-lg bg-muted border border-border flex items-start gap-3">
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
              <h2 className="text-3xl font-bold font-serif text-foreground mb-6">The Tri-Strokes Method</h2>
              <Card className="border-none shadow-lg overflow-hidden">
                <div className="bg-primary p-6 text-primary-foreground">
                  <h3 className="text-xl font-bold font-serif mb-2">How It Works</h3>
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
      </section>

      {/* Program Structure */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground">Program Structure</h2>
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
                <Card className="flex-1 border-none shadow-sm mb-0">
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground font-serif">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="max-w-5xl mx-auto"
          >
            <Card className="border-primary/15 shadow-lg overflow-hidden">
              <div className="p-6 md:p-8 bg-primary text-primary-foreground">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-primary-foreground/75 text-xs uppercase tracking-widest mb-2">Program PDF</p>
                    <h2 className="text-2xl md:text-3xl font-bold font-serif flex items-center gap-2">
                      <FileText size={24} />
                      Dalphina Academy Brochure
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                      <a href={brochurePath} target="_blank" rel="noopener noreferrer">
                        View PDF
                        <ExternalLink size={16} />
                      </a>
                    </Button>
                    <Button asChild className="bg-white text-primary hover:bg-white/90">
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
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent text-accent-foreground text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-serif">Start Your Transformation</h2>
          <p className="mt-3 text-accent-foreground/80 max-w-xl mx-auto">
            Enroll in Impressive Font+ today and see visible improvement in just 6 days.
          </p>
          <Link to="/contact">
            <Button size="lg" className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground px-10">
              Enquire Now
              <ArrowRight size={16} />
            </Button>
          </Link>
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
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground">Workshop in Action</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Real classroom snapshots from our Impressive Font+ training flow.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {coursePhotos.map((photo, i) => (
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
                  alt={`Handwriting workshop photo ${i + 1}`}
                  className="h-44 md:h-52 w-full object-cover"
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

export default Courses;
