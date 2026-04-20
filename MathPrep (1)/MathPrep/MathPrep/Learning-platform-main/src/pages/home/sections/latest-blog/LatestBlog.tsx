import React from "react";
import styles from "./latest-blog.module.scss";
import { blogImages } from "../../../../assets/home-page-imgs/whyChooseImgs";
import BlogCard from "../../../../components/ui/bloq-card/BlogCard";
const mockPosts = {
  latest_blogs: [
    {
      bi: blogImages[0],
      pd: "2025-05-15",
      rt: "4 min read",
      t: "Top 5 Study Tips for Final Exams",
      sd: "Discover effective strategies to stay focused and ace your finals with less stress.",
    },
    {
      bi: blogImages[1],
      pd: "2025-05-28",
      rt: "6 min read",
      t: "How to Write a College Application Essay That Stands Out",
      sd: "Learn how to craft a compelling personal statement that captures attention.",
    },
    {
      bi: blogImages[0],
      pd: "2025-06-05",
      rt: "5 min read",
      t: "Time Management for Busy Students",
      sd: "Master time management techniques to balance school, hobbies, and social life effectively.",
    },
  ],
};

const LatestBlog = () => {
  return (
    <section className={styles.blog}>
      <div className={styles.blog_container}>
        <div className={styles.blog_container_head}>
          <h2 className={styles.title}>The Latest Blog</h2>
        </div>
        <div className={styles.blog_container_cards}>
          {mockPosts.latest_blogs.map((post, idx) => (
            <BlogCard {...post} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlog;
