import { photo02, photo06, photo09, photo14, photo22 } from "@/data/galleryPhotos";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  seoDescription: string;
  coverImage: string;
  coverAlt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  tags: string[];
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "improve-handwriting-in-6-days",
    title: "How to Improve Handwriting in 6 Days: A Practical Parent Guide",
    excerpt:
      "A realistic day-by-day approach to improve handwriting using structured practice, posture correction, and letter consistency drills.",
    seoDescription:
      "Learn a practical 6-day handwriting improvement plan for students with simple exercises on slant, size, spacing, and shape.",
    coverImage: photo06,
    coverAlt: "Student practicing structured handwriting drills in class",
    publishedAt: "2026-01-14",
    readTime: "7 min read",
    author: "Dalphina Academy Team",
    tags: ["Handwriting Tips", "Parents", "Student Practice"],
    content: [
      "Most handwriting struggles come from inconsistency, not lack of intelligence. Students often know what a letter looks like but cannot reproduce it the same way each time.",
      "The fastest improvement happens when training follows a structure. Start with warm-up strokes, move to letter families, then words, and finally sentence flow. This is the same progression used in Dalphina Academy's core program.",
      "Day 1 should focus on baseline habits: seated posture, paper angle, grip pressure, and speed control. Day 2 and Day 3 should focus on letter formation quality and repeatability. Day 4 should introduce spacing and rhythm. Day 5 should combine speed with legibility. Day 6 should include a before-and-after review to measure progress.",
      "Parents can help by keeping practice short and consistent. A 20-minute focused session is usually better than long, distracted writing sessions.",
      "When students track progress daily, confidence improves quickly. Better handwriting is not a talent issue. It is a training issue, and structured training works.",
    ],
  },
  {
    slug: "4s-technique-for-neat-writing",
    title: "The 4S Technique Explained: Slant, Size, Space, and Shape",
    excerpt:
      "Understand the four core handwriting pillars and how each one affects readability, speed, and writing confidence.",
    seoDescription:
      "Explore the 4S handwriting method: Slant, Size, Space, and Shape, and learn how each factor builds neat and readable writing.",
    coverImage: photo09,
    coverAlt: "Handwriting worksheet showing letter consistency and spacing",
    publishedAt: "2026-01-26",
    readTime: "6 min read",
    author: "Dalphina Academy Team",
    tags: ["4S Technique", "Handwriting Method", "Learning"],
    content: [
      "The 4S Technique is a simple framework for identifying why handwriting looks untidy and what to fix first.",
      "Slant controls visual rhythm. If slant changes from letter to letter, writing looks unstable. Size controls legibility. Oversized or compressed letters make reading hard. Space controls clarity between letters and words. Shape controls the identity of each letter.",
      "Students improve faster when they evaluate one S at a time instead of trying to fix everything together. For example, if shape is good but spacing is poor, work on spacing grids and sentence pacing drills.",
      "Teachers and parents can use the 4S checklist in every notebook correction. It gives objective feedback and avoids vague comments like write neatly.",
      "The biggest advantage of the 4S model is that it turns handwriting into a measurable skill. Once measurable, it becomes trainable.",
    ],
  },
  {
    slug: "tri-strokes-method-for-cursive-writing",
    title: "Tri-Strokes Method: A Smarter Way to Teach English Cursive",
    excerpt:
      "Why breaking letters into entry, body, and exit strokes helps students write cleaner cursive with better speed.",
    seoDescription:
      "Learn how the Tri-strokes method improves cursive writing by training entry strokes, body strokes, and exit strokes step by step.",
    coverImage: photo14,
    coverAlt: "Cursive handwriting training session with guided strokes",
    publishedAt: "2026-02-03",
    readTime: "5 min read",
    author: "Dalphina Academy Team",
    tags: ["Cursive Writing", "Tri-strokes", "Teaching Strategy"],
    content: [
      "Many students struggle in cursive because they memorize full letters instead of mastering stroke patterns.",
      "The Tri-strokes method splits every letter into entry strokes, body strokes, and exit strokes. This reduces complexity and improves consistency.",
      "Entry strokes set direction and angle. Body strokes build the main form of the letter. Exit strokes ensure smooth connection to the next letter. Practicing these parts separately improves both neatness and flow.",
      "This method is especially useful for children who write slowly or press too hard. As stroke control improves, hand fatigue decreases and writing speed naturally increases.",
      "For schools, Tri-strokes offers a teachable system that can be repeated across classes and teachers with similar outcomes.",
    ],
  },
  {
    slug: "handwriting-mistakes-students-make",
    title: "7 Common Handwriting Mistakes Students Make and How to Fix Them",
    excerpt:
      "From uneven spacing to inconsistent letter height, here are the most frequent handwriting errors and practical corrections.",
    seoDescription:
      "Discover 7 common handwriting mistakes in students and practical correction methods for better neatness and speed.",
    coverImage: photo02,
    coverAlt: "Notebook page with handwriting correction guidance",
    publishedAt: "2026-02-16",
    readTime: "8 min read",
    author: "Dalphina Academy Team",
    tags: ["Handwriting Mistakes", "School Students", "Correction"],
    content: [
      "The most common mistakes include irregular slant, uneven letter size, weak baseline control, crowded spacing, poor joins, high writing pressure, and rushing without rhythm.",
      "Each problem has a direct solution. Baseline errors improve with ruled writing drills. Spacing errors improve with word-gap markers. Pressure issues improve with grip and wrist relaxation exercises.",
      "A common teaching mistake is correcting final pages without correcting the writing process. Process correction gives long-term improvement, while output correction gives only temporary results.",
      "Students should be corrected with one priority at a time. If you fix too many issues at once, performance drops and confidence falls.",
      "Consistent weekly review prevents old habits from returning. Handwriting improvement is stable when practice and feedback stay aligned.",
    ],
  },
  {
    slug: "how-schools-can-run-handwriting-program",
    title: "How Schools Can Run an Effective Handwriting Improvement Program",
    excerpt:
      "A school-ready framework for planning, training, implementation, and progress tracking in handwriting programs.",
    seoDescription:
      "A practical framework for schools to implement handwriting improvement programs with teacher training and progress tracking.",
    coverImage: photo22,
    coverAlt: "Classroom handwriting program activity with students",
    publishedAt: "2026-02-28",
    readTime: "7 min read",
    author: "Dalphina Academy Team",
    tags: ["Schools", "Teacher Training", "Program Design"],
    content: [
      "School handwriting programs work best when they are treated like skill training, not as random handwriting periods.",
      "Start with baseline assessment by class level. Then standardize teaching flow with clear daily goals and worksheet progression.",
      "Teacher training is essential. When teachers use the same correction language and stroke model, students improve faster and confusion decreases.",
      "Progress should be measured through readability, consistency, and writing speed benchmarks. Schools should document before-and-after samples for each batch.",
      "A well-run handwriting program improves not only notebooks but also student confidence in exams and classroom participation.",
    ],
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((post) => post.slug === slug);
