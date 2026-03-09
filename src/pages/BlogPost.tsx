import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { getBlogPostBySlug } from "@/data/blogPosts";
import { setSeoMeta } from "@/lib/seo";
import NotFound from "./NotFound";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  useEffect(() => {
    if (!post) return;

    setSeoMeta({
      title: `${post.title} | Dalphina Academy Blog`,
      description: post.seoDescription,
    });
  }, [post]);

  if (!post) {
    return <NotFound />;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: "Dalphina Academy",
    },
    description: post.seoDescription,
  };

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-muted/50 py-14 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blogs" className="inline-block">
            <Button variant="outline" className="mb-6 h-10 rounded-full">
              <ArrowLeft size={16} />
              Back to Blog
            </Button>
          </Link>

          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-extrabold leading-tight text-foreground md:text-5xl">{post.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{post.excerpt}</p>

            <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={15} />
                {dateFormat.format(new Date(post.publishedAt))}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User size={15} />
                {post.author}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {tag}
                </span>
              ))}
            </div>

            <img
              src={post.coverImage}
              alt={post.coverAlt}
              className="mt-8 h-64 w-full rounded-2xl object-cover shadow-lg md:h-80"
            />
          </div>
        </div>
      </section>

      <article className="py-14 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-5">
            {post.content.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-foreground md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      <section className="bg-muted/50 py-14 md:py-16">
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">Want Personalized Handwriting Guidance?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Talk to Dalphina Academy and find the right program plan for your child or institution.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact">
              <Button className="h-11 rounded-full bg-primary px-8 hover:bg-primary/90">Enquire Now</Button>
            </Link>
            <Link to="/courses">
              <Button variant="outline" className="h-11 rounded-full px-8">View Courses</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
