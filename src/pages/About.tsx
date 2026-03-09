import { motion } from "framer-motion";
import { Target, Eye, PenTool, Ruler, MoveHorizontal, Shapes } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import GalleryMarquee from "@/components/GalleryMarquee";
import ScrollSection from "@/components/ScrollSection";
import { aboutPhotos } from "@/data/galleryPhotos";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const fourS = [
  {
    icon: PenTool,
    title: "Slant",
    description: "Consistent letter angles create rhythm and visual harmony in your writing.",
  },
  {
    icon: Ruler,
    title: "Size",
    description: "Uniform letter heights ensure readability and a polished appearance.",
  },
  {
    icon: MoveHorizontal,
    title: "Space",
    description: "Even spacing between letters and words creates clarity and flow.",
  },
  {
    icon: Shapes,
    title: "Shape",
    description: "Well-formed letterforms bring elegance and character to your handwriting.",
  },
];

const About = () => {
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
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-primary-foreground/85">About Us</p>
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">Put Pen to Papers</h1>
            <p className="mt-4 text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
              Dalphina Academy was founded in 2022 in Devakottai, Sivagangai, with a mission to 
              transform handwriting through science-backed techniques.
            </p>
            <p className="mt-3 text-2xl text-primary-foreground/95 font-calligraphy-alt md:text-3xl">Every child can write with confidence.</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <ScrollSection className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid max-w-4xl gap-8 lg:grid-cols-2 mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <Card className="h-full border border-border/70 bg-card/90 shadow-xl">
                <CardContent className="p-6 md:p-8">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Target className="text-primary" size={28} />
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold">Our Mission</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    To make beautiful handwriting accessible to every student through structured, 
                    efficient, and enjoyable training programs that deliver visible results in just 6 days.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <Card className="h-full border border-border/70 bg-card/90 shadow-xl">
                <CardContent className="p-6 md:p-8">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20">
                    <Eye className="text-primary" size={28} />
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold">Our Vision</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    To be the leading handwriting improvement academy in India, inspiring confidence 
                    and creativity through the art of beautiful writing.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </ScrollSection>

      {/* Story */}
      <ScrollSection className="bg-muted/60 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="mb-3 text-3xl font-extrabold text-foreground md:text-4xl">Our Story</h2>
            <p className="mb-6 font-calligraphy text-xl text-primary md:text-2xl">Built for clarity, speed, and style.</p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Founded in 2022 and based in the heritage town of Devakottai, Sivagangai district, 
              Dalphina Academy was born from a simple observation: handwriting is a skill that can be 
              systematically taught and dramatically improved. Our founder developed the 4S's Technique 
              after extensive research, creating a method that consistently delivers remarkable transformations 
              in just 6 days. Today, we've trained over 1,000 students across 50+ schools, proving that 
              beautiful handwriting is within everyone's reach.
            </p>
          </motion.div>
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
            className="mb-10 text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Inside Our Sessions</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              A closer look at how students learn stroke control, rhythm, and letter consistency.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3 max-w-6xl mx-auto">
            {aboutPhotos.slice(0, 3).map((photo, i) => (
              <motion.div
                key={photo}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-sm">
                  <img src={photo} alt={`Dalphina Academy classroom practice ${i + 1}`} className="h-56 w-full object-cover" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>

      {/* 4S's Technique */}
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
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">The 4S's Technique</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              Our proprietary methodology focuses on four fundamental pillars of beautiful handwriting
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {fourS.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="h-full border border-border/70 bg-card/90 text-center shadow-md transition-shadow hover:shadow-xl group">
                  <CardContent className="p-6 pt-8">
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="text-primary" size={28} />
                    </div>
                    <h3 className="mb-2 text-xl font-extrabold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
            className="mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">Academy Moments</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              A glimpse into student practice sessions and classroom experiences.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <GalleryMarquee photos={aboutPhotos} altPrefix="Dalphina Academy moment" itemHeightClass="h-64 md:h-80" />
          </div>
        </div>
      </ScrollSection>
    </Layout>
  );
};

export default About;
