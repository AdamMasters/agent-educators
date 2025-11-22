import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useQuery } from "@tanstack/react-query";
import { Star, ArrowLeft, ExternalLink, User } from "lucide-react";
import type { Agent, User as UserType } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function AgentDetail() {
  const [, params] = useRoute("/gallery/:id");
  const agentId = params?.id;

  const { data: agent, isLoading: agentLoading } = useQuery<Agent>({
    queryKey: ["/api/agents", agentId],
    enabled: !!agentId,
  });

  const { data: creator, isLoading: creatorLoading } = useQuery<UserType>({
    queryKey: ["/api/users", agent?.creatorId],
    enabled: !!agent?.creatorId,
  });

  if (agentLoading || !agent) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <Skeleton className="h-10 w-40 mb-8" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  const getCreatorName = () => {
    if (!creator) return "Anonymous";
    if (creator.firstName && creator.lastName) {
      return `${creator.firstName} ${creator.lastName}`;
    }
    return creator.email || "Anonymous";
  };

  const getCreatorInitials = () => {
    if (!creator) return "A";
    const first = creator.firstName?.[0] || "";
    const last = creator.lastName?.[0] || "";
    return (first + last).toUpperCase() || creator.email?.[0]?.toUpperCase() || "A";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <Link href="/gallery">
            <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-to-gallery">
              <ArrowLeft className="w-4 h-4" />
              Back to Gallery
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        {/* Agent Header */}
        <div className="space-y-6">
          <div className="flex items-start gap-6">
            <Avatar className="h-20 w-20 border-4 flex-shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary font-bold text-2xl">
                {agent.subject[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{agent.name}</h1>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary" className="text-sm px-3 py-1">{agent.subject}</Badge>
                {agent.examBoard && (
                  <Badge variant="outline" className="text-sm px-3 py-1">{agent.examBoard}</Badge>
                )}
                <Badge variant="outline" className="text-sm px-3 py-1">{agent.platform}</Badge>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= (agent.rating || 0)
                          ? "fill-chart-4 text-chart-4"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{agent.rating?.toFixed(1) || "0.0"}</span>
                <span className="text-sm text-muted-foreground">
                  ({agent.ratingCount || 0} {agent.ratingCount === 1 ? "rating" : "ratings"})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">About This Agent</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-wrap">
              {agent.description}
            </p>
            
            {agent.tags && agent.tags.length > 0 && (
              <div className="pt-4 border-t">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {agent.tags.map((tag, i) => (
                    <Badge key={i} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* How to Use */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">How to Use</CardTitle>
            <CardDescription>
              Access this AI agent through {agent.platform}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
              <li>Click the button below to access the agent</li>
              <li>Familiarize yourself with the agent's capabilities for {agent.subject}</li>
              {agent.examBoard && <li>Use it to support {agent.examBoard} curriculum content</li>}
              <li>Provide feedback to help improve the agent</li>
            </ol>
            
            {agent.agentUrl && (
              <Button asChild size="lg" className="w-full gap-2" data-testid="button-use-agent">
                <a href={agent.agentUrl} target="_blank" rel="noopener noreferrer">
                  Use This Agent
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Creator Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">About the Creator</CardTitle>
          </CardHeader>
          <CardContent>
            {creatorLoading ? (
              <div className="flex items-center gap-4">
                <Skeleton className="h-14 w-14 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
            ) : creator ? (
              <div className="flex items-start gap-4">
                <Avatar className="h-14 w-14 border-2">
                  {creator.profileImageUrl ? (
                    <img src={creator.profileImageUrl} alt={getCreatorName()} className="object-cover" />
                  ) : (
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {getCreatorInitials()}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold mb-1">{getCreatorName()}</h3>
                  {creator.school && (
                    <p className="text-sm text-muted-foreground mb-2">{creator.school}</p>
                  )}
                  {creator.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed">{creator.bio}</p>
                  )}
                  {creator.qualifications && (
                    <p className="text-xs text-muted-foreground mt-2">
                      <span className="font-semibold">Qualifications:</span> {creator.qualifications}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-muted-foreground">
                <User className="w-5 h-5" />
                <span>Creator information not available</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
