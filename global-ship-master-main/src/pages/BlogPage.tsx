import React from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Web Development: Trends to Watch in 2025",
    excerpt: "Explore the latest trends shaping web development, from AI integration to new frameworks and tools that will define the industry.",
    author: "Sarah Nakamura",
    date: "2025-01-15",
    category: "Web Development",
    readTime: "5 min read",
    slug: "future-web-development-2025",
    featured: true,
  },
  {
    id: 2,
    title: "From Zero to Mobile Developer: A Success Story",
    excerpt: "Follow John's journey from complete beginner to landing a job at a top fintech company in just 8 weeks.",
    author: "Mary Adong",
    date: "2025-01-10",
    category: "Success Stories",
    readTime: "8 min read",
    slug: "zero-to-mobile-developer",
    featured: false,
  },
  {
    id: 3,
    title: "Why Data Science is Cameroon's Next Big Opportunity",
    excerpt: "Discover how data science is transforming industries in Cameroon and why now is the perfect time to start your data career.",
    author: "James Okello",
    date: "2025-01-05",
    category: "Data Science",
    readTime: "6 min read",
    slug: "data-science-cameroon-opportunity",
    featured: false,
  },
  {
    id: 4,
    title: "Building Your First React App: A Beginner's Guide",
    excerpt: "Step-by-step tutorial for complete beginners to build their first React application with modern best practices.",
    author: "David Kizza",
    date: "2025-01-01",
    category: "Tutorials",
    readTime: "12 min read",
    slug: "building-first-react-app",
    featured: false,
  },
];

const categories = ["All", "Web Development", "Mobile Development", "Data Science", "Success Stories", "Tutorials"];

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 hero-gradient text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-white/30">
            Tech Insights
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            UBa Tech Blog
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Insights, tutorials, and success stories from cameroon's leading tech bootcamp
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Featured Post */}
          {blogPosts.filter(post => post.featured).map((post) => (
            <Card key={post.id} className="floating-card mb-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-primary/20 to-primary/5 rounded-l-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-4">
                      <span className="text-white font-bold text-2xl">
                        {post.title.split(' ').slice(0, 2).map(w => w[0]).join('')}
                      </span>
                    </div>
                    <Badge variant="default">Featured Post</Badge>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge variant="secondary" className="mb-4 w-fit">
                    {post.category}
                  </Badge>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{post.title}</h2>
                  <p className="text-muted-foreground mb-6">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                  
                  <Link to={`/blog/${post.slug}`}>
                    <Button className="w-fit">
                      Read Full Article
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <Card key={post.id} className="floating-card">
                <CardHeader className="pb-4">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {post.title.split(' ').slice(0, 2).map(w => w[0]).join('')}
                      </span>
                    </div>
                  </div>
                  
                  <Badge variant="secondary" className="mb-3 w-fit">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg leading-tight">{post.title}</CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <Link to={`/blog/${post.slug}`}>
                      <Button size="sm" variant="outline">
                        Read More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Posts
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;