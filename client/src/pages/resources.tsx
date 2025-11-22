import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Clock, Calendar } from "lucide-react";
import type { BlogPost } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

export default function Resources() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog/posts"],
  });

  const sortedPosts = posts?.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const categories = ["Getting Started", "Best Practices", "Case Studies", "AI Tools", "Education Trends"];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-start gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-primary mt-1" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Resources & Blog</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Expert insights, practical guides, and the latest trends in AI-powered education
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b bg-background py-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant="secondary"
                className="text-sm px-4 py-2 cursor-pointer hover-elevate"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader className="gap-4">
                    <Skeleton className="h-48 w-full rounded-md" />
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : sortedPosts && sortedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedPosts.map((post) => (
                <Link key={post.id} href={`/resources/${post.id}`}>
                  <Card className="h-full hover-elevate active-elevate-2 cursor-pointer overflow-hidden" data-testid={`card-post-${post.id}`}>
                    {/* Featured Image */}
                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
                      <BookOpen className="w-16 h-16 text-primary/40" />
                    </div>

                    <CardHeader className="gap-3">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">
                          {post.category}
                        </Badge>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDistanceToNow(new Date(post.publishedAt), { addSuffix: true })}
                        </div>
                      </div>

                      <CardTitle className="text-xl line-clamp-2 leading-snug">
                        {post.title}
                      </CardTitle>

                      <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                              {post.authorId[0]?.toUpperCase() || "A"}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">Author</span>
                        </div>
                        {post.readTime && (
                          <>
                            <span>•</span>
                            <div className="flex items-center gap-1 text-xs">
                              <Clock className="w-3 h-3" />
                              {post.readTime}
                            </div>
                          </>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No articles yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Check back soon for expert insights and practical guides
                </p>
              </div>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
