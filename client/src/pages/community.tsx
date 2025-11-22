import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { MessageSquare, ThumbsUp, Pin, Plus, Users } from "lucide-react";
import type { ForumPost } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

export default function Community() {
  const { isAuthenticated } = useAuth();

  const { data: posts, isLoading } = useQuery<ForumPost[]>({
    queryKey: ["/api/forum/posts"],
  });

  // Sort posts: pinned first, then by creation date
  const sortedPosts = posts
    ?.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const categories = [
    "Course Q&A",
    "Agent Builds",
    "Best Practices",
    "Success Stories",
    "Feature Requests",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Community Forum</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Connect with fellow educators, share insights, and get help from the community
              </p>
            </div>
            {isAuthenticated && (
              <Link href="/community/new">
                <Button size="lg" className="gap-2" data-testid="button-new-post">
                  <Plus className="w-5 h-5" />
                  New Post
                </Button>
              </Link>
            )}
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

      {/* Posts */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : sortedPosts && sortedPosts.length > 0 ? (
            <div className="space-y-4">
              {sortedPosts.map((post) => (
                <ForumPostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No posts yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Be the first to start a discussion in the community!
                </p>
                {isAuthenticated && (
                  <Link href="/community/new">
                    <Button className="mt-4 gap-2">
                      <Plus className="w-4 h-4" />
                      Create First Post
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          )}
        </div>
      </section>

      {/* Floating New Post Button (Mobile) */}
      {isAuthenticated && (
        <Link href="/community/new">
          <Button
            size="lg"
            className="fixed bottom-6 right-6 rounded-full shadow-lg lg:hidden gap-2"
            data-testid="button-new-post-mobile"
          >
            <Plus className="w-5 h-5" />
            New Post
          </Button>
        </Link>
      )}
    </div>
  );
}

// Forum Post Card Component
function ForumPostCard({ post }: { post: ForumPost }) {
  return (
    <Link href={`/community/${post.id}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-post-${post.id}`}>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <Avatar className="h-12 w-12 flex-shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {post.userId[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex items-start gap-3">
                {post.isPinned && (
                  <Pin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg line-clamp-2 mb-2">
                    {post.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground">
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                    <span>•</span>
                    <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {post.content}
              </p>

              <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  <span>0 replies</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
