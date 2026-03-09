import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/Layout";
import ScrollSection from "@/components/ScrollSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blogPosts";
import { setSeoMeta } from "@/lib/seo";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const Blogs = () => {
  const [featured, ...remaining] = blogPosts;

  useEffect(() => {
    setSeoMeta({
      title: "Handwriting Blog | Dalphina Academy",
      description:
        "Expert handwriting improvement tips, student practice guides, and school implementation insights from Dalphina Academy.",
    });
  }, []);

  return (
    <Layout>
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 py-20 text-primary-foreground md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,255,255,0.28),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(255,255,255,0.2),transparent_34%)]" />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-3xl">
            <p className="mb-3 text-sm uppercase tracking-[0.26em] text-primary-foreground/85">Insights & Articles</p>
            <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">Dalphina Academy Blog</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              Practical handwriting guides for parents, students, and schools. Learn methods that improve writing quality with measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      <ScrollSection className="py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Card className="overflow-hidden border border-border/70 bg-card/90 shadow-xl">
              <img src={featured.coverImage} alt={featured.coverAlt} className="h-64 w-full object-cover md:h-80" />
              <CardContent className="p-6 md:p-8">
                <p className="mb-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  Featured Article
                </p>
                <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">{featured.title}</h2>
                <p className="mt-3 max-w-3xl text-muted-foreground">{featured.excerpt}</p>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    {dateFormat.format(new Date(featured.publishedAt))}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} />
                    {featured.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <User size={14} />
                    {featured.author}
                  </span>
                </div>

                <Link to={`/blogs/${featured.slug}`} className="mt-7 inline-block">
                  <Button className="h-11 rounded-full bg-primary px-6 hover:bg-primary/90">
                    Read Article
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </CardContent>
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
            <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">Latest Posts</h2>
            <p className="mt-3 text-muted-foreground">Fresh handwriting content tailored for real classroom and home practice.</p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {remaining.map((post, index) => (
              <motion.div
                key={post.slug}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={index + 1}
              >
                <Card className="h-full border border-border/70 bg-card/90 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img src={post.coverImage} alt={post.coverAlt} className="h-52 w-full object-cover" />
                  <CardContent className="flex h-full flex-col p-6">
                    <h3 className="text-xl font-bold text-foreground">{post.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{dateFormat.format(new Date(post.publishedAt))}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <Link to={`/blogs/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Read More
                      <ArrowRight size={15} />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>
    </Layout>
  );
};

export default Blogs;
