import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { Search, Star, Plus, Filter } from "lucide-react";
import type { Agent } from "@shared/schema";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";

export default function Gallery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [examBoardFilter, setExamBoardFilter] = useState<string>("all");
  const { isAuthenticated } = useAuth();

  const { data: agents, isLoading } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const approvedAgents = agents?.filter((agent) => agent.status === "approved");

  const subjects = ["all", ...(new Set(approvedAgents?.map((a) => a.subject) || []))];
  const examBoards = ["all", ...(new Set(approvedAgents?.map((a) => a.examBoard).filter(Boolean) || []))];

  const filteredAgents = approvedAgents?.filter((agent) => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = subjectFilter === "all" || agent.subject === subjectFilter;
    const matchesExamBoard = examBoardFilter === "all" || agent.examBoard === examBoardFilter;
    return matchesSearch && matchesSubject && matchesExamBoard;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Agent Gallery</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Explore AI agents created by educators worldwide. Find inspiration or use them directly in your teaching.
              </p>
            </div>
            {isAuthenticated && (
              <Link href="/gallery/submit">
                <Button size="lg" className="gap-2" data-testid="button-submit-agent">
                  <Plus className="w-5 h-5" />
                  Submit Agent
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b bg-background sticky top-16 z-40 backdrop-blur-sm bg-background/95">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search agents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-agents"
              />
            </div>
            
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="w-full md:w-56" data-testid="select-subject">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject}>
                    {subject === "all" ? "All Subjects" : subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={examBoardFilter} onValueChange={setExamBoardFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-exam-board">
                <SelectValue placeholder="Exam Board" />
              </SelectTrigger>
              <SelectContent>
                {examBoards.map((board) => (
                  <SelectItem key={board || "all"} value={board || "all"}>
                    {board === "all" ? "All Boards" : board}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Agent Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader className="gap-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : filteredAgents && filteredAgents.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {filteredAgents.length} {filteredAgents.length === 1 ? "agent" : "agents"}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredAgents.map((agent) => (
                  <Link key={agent.id} href={`/gallery/${agent.id}`}>
                    <Card className="h-full hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-agent-${agent.id}`}>
                      <CardHeader className="gap-4">
                        <div className="flex items-start gap-3">
                          <Avatar className="h-12 w-12 border-2">
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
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

                      <CardContent className="space-y-4">
                        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                          {agent.description}
                        </CardDescription>

                        {agent.tags && agent.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {agent.tags.slice(0, 3).map((tag, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center gap-2 pt-2 border-t">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-chart-4 text-chart-4" />
                            <span className="text-sm font-medium">{agent.rating?.toFixed(1) || "0.0"}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({agent.ratingCount || 0} {agent.ratingCount === 1 ? "rating" : "ratings"})
                          </span>
                          <Badge variant="secondary" className="ml-auto text-xs">
                            {agent.platform}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                  <Filter className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No agents found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Try adjusting your filters or search query
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSubjectFilter("all");
                    setExamBoardFilter("all");
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </div>
            </Card>
          )}
        </div>
      </section>

      {/* Floating Submit Button (Mobile) */}
      {isAuthenticated && (
        <Link href="/gallery/submit">
          <Button
            size="lg"
            className="fixed bottom-6 right-6 rounded-full shadow-lg lg:hidden gap-2"
            data-testid="button-submit-agent-mobile"
          >
            <Plus className="w-5 h-5" />
            Submit
          </Button>
        </Link>
      )}
    </div>
  );
}
