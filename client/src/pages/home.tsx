import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { BookOpen, Users, Share2, Star, TrendingUp, Award } from "lucide-react";
import type { Agent, NewsletterSubscription } from "@shared/schema";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  // Fetch featured agents
  const { data: featuredAgents, isLoading: agentsLoading } = useQuery<Agent[]>({
    queryKey: ["/api/agents/featured"],
  });

  // Newsletter subscription mutation
  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest<NewsletterSubscription>("POST", "/api/newsletter/subscribe", { email });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5 -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
                Empower Your Teaching with AI Agents You Build Yourself
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Master AI agent creation with step-by-step courses, build custom tutors for your specific curriculum, 
                and join a community of innovative educators transforming education.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button asChild size="lg" className="min-h-12 px-8" data-testid="button-start-learning">
                  <Link href="/courses">Start Learning</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="min-h-12 px-8" data-testid="button-join-community">
                  <Link href="/community">Join Community</Link>
                </Button>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-3xl blur-3xl" />
              <Card className="relative bg-card/80 backdrop-blur border-2">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">Build Your First AI Agent</CardTitle>
                  <CardDescription>Transform your teaching in 5 modules</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    "Understanding AI Agents",
                    "Prompt Engineering",
                    "Building Your Agent",
                    "Advanced Techniques",
                    "Sharing & Scaling"
                  ].map((module, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover-elevate">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                        {i + 1}
                      </div>
                      <span className="font-medium">{module}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Learn</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Master AI agent creation with step-by-step courses designed specifically for educators
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle className="text-2xl">Build</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Create custom AI tutors tailored to your specific curriculum and exam boards
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <Share2 className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-2xl">Share</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Join a thriving community of innovative educators sharing best practices
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Agents */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-2">Featured AI Agents</h2>
              <p className="text-muted-foreground text-lg">Discover agents created by our community</p>
            </div>
            <Button asChild variant="outline" data-testid="button-view-gallery">
              <Link href="/gallery">View Gallery</Link>
            </Button>
          </div>

          {agentsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader className="gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : featuredAgents && featuredAgents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {featuredAgents.slice(0, 6).map((agent) => (
                <Link key={agent.id} href={`/gallery/${agent.id}`}>
                  <Card className="h-full hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-agent-${agent.id}`}>
                    <CardHeader className="gap-4">
                      <div className="flex items-start gap-3">
                        <Avatar className="h-12 w-12 border-2">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {agent.subject[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-lg mb-1 line-clamp-1">{agent.name}</CardTitle>
                          <div className="flex flex-wrap gap-1.5">
                            <Badge variant="secondary" className="text-xs">{agent.subject}</Badge>
                            {agent.examBoard && (
                              <Badge variant="outline" className="text-xs">{agent.examBoard}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {agent.description}
                      </p>
                      <div className="flex items-center gap-2 pt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-chart-4 text-chart-4" />
                          <span className="text-sm font-medium">{agent.rating?.toFixed(1) || "0.0"}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          ({agent.ratingCount || 0} {agent.ratingCount === 1 ? "rating" : "ratings"})
                        </span>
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
                  <Users className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No featured agents yet</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Be the first to create and share an AI agent with the community!
                </p>
                <Button asChild className="mt-4">
                  <Link href="/gallery/submit">Submit Your Agent</Link>
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Users className="w-6 h-6" />
                <div className="text-4xl font-bold">500+</div>
              </div>
              <div className="text-primary-foreground/90 text-lg">Educators Building</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <Award className="w-6 h-6" />
                <div className="text-4xl font-bold">1,200+</div>
              </div>
              <div className="text-primary-foreground/90 text-lg">AI Agents Created</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="w-6 h-6" />
                <div className="text-4xl font-bold">15+</div>
              </div>
              <div className="text-primary-foreground/90 text-lg">Expert-Led Courses</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Card className="border-2">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-3xl mb-2">Stay Updated</CardTitle>
              <CardDescription className="text-base">
                Join our newsletter for the latest courses, tips, and community highlights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  type="submit" 
                  disabled={newsletterMutation.isPending}
                  data-testid="button-newsletter-subscribe"
                >
                  {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Agent Educators</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Empowering educators to build AI agents for transformative teaching experiences.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold">Learn</h3>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/courses" className="hover:text-foreground transition-colors">Courses</Link>
                <Link href="/toolbox" className="hover:text-foreground transition-colors">AI Toolbox</Link>
                <Link href="/resources" className="hover:text-foreground transition-colors">Resources</Link>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Community</h3>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link href="/gallery" className="hover:text-foreground transition-colors">Agent Gallery</Link>
                <Link href="/community" className="hover:text-foreground transition-colors">Forum</Link>
                <Link href="/gallery/submit" className="hover:text-foreground transition-colors">Submit Agent</Link>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">About</h3>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">About Us</a>
                <a href="#" className="hover:text-foreground transition-colors">Contact</a>
                <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Agent Educators. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
