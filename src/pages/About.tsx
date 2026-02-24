import { motion } from "framer-motion";
import { Target, Eye, PenTool, Ruler, MoveHorizontal, Shapes } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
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
      <section className="bg-gradient-to-br from-primary to-primary/85 py-20 text-primary-foreground">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-3">About Us</p>
            <h1 className="text-4xl md:text-5xl font-bold font-serif">Put Pen to Papers</h1>
            <p className="mt-4 text-lg text-primary-foreground/85 max-w-xl leading-relaxed">
              Dalphina Academy was founded in 2022 in Devakottai, Sivagangai, with a mission to 
              transform handwriting through science-backed techniques.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={0}
            >
              <Card className="h-full border-none shadow-lg bg-primary text-primary-foreground">
                <CardContent className="p-8">
                  <Target className="mb-4" size={36} />
                  <h3 className="text-2xl font-bold font-serif mb-3">Our Mission</h3>
                  <p className="text-primary-foreground/85 leading-relaxed">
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
              <Card className="h-full border-none shadow-lg bg-accent text-accent-foreground">
                <CardContent className="p-8">
                  <Eye className="mb-4" size={36} />
                  <h3 className="text-2xl font-bold font-serif mb-3">Our Vision</h3>
                  <p className="text-accent-foreground/85 leading-relaxed">
                    To be the leading handwriting improvement academy in India, inspiring confidence 
                    and creativity through the art of beautiful writing.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-6">Our Story</h2>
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
      </section>

      {/* 4S's Technique */}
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
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground">The 4S's Technique</h2>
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
                <Card className="h-full text-center border-none shadow-md hover:shadow-xl transition-shadow group">
                  <CardContent className="p-6 pt-8">
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="text-primary" size={28} />
                    </div>
                    <h3 className="text-xl font-bold font-serif text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground">Academy Moments</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
              A glimpse into student practice sessions and classroom experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {aboutPhotos.map((photo, i) => (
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
                  alt={`Dalphina Academy moment ${i + 1}`}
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

export default About;
