import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Clock, Signal, Search } from "lucide-react";
import type { Course } from "@shared/schema";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const { data: courses, isLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses"],
  });

  const filteredCourses = courses?.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === "all" || course.difficulty === difficultyFilter;
    const matchesType = typeFilter === "all" || 
                       (typeFilter === "free" && !course.isPremium) ||
                       (typeFilter === "premium" && course.isPremium);
    return matchesSearch && matchesDifficulty && matchesType;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner": return "bg-chart-3/10 text-chart-3 border-chart-3/20";
      case "intermediate": return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "advanced": return "bg-chart-2/10 text-chart-2 border-chart-2/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Courses</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Master AI agent creation with our comprehensive course catalog. From fundamentals to advanced techniques.
          </p>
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
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-courses"
              />
            </div>
            
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-difficulty">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-type">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader className="gap-4">
                    <Skeleton className="h-40 w-full rounded-md" />
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : filteredCourses && filteredCourses.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <Link key={course.id} href={`/courses/${course.id}`}>
                    <Card className="h-full hover-elevate active-elevate-2 cursor-pointer overflow-hidden" data-testid={`card-course-${course.id}`}>
                      {/* Thumbnail */}
                      <div className="relative h-40 bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-primary/40" />
                        {course.isPremium && (
                          <Badge className="absolute top-3 right-3 bg-chart-2 text-white border-0">
                            Premium
                          </Badge>
                        )}
                        {!course.isPremium && (
                          <Badge className="absolute top-3 right-3 bg-chart-3 text-white border-0">
                            Free
                          </Badge>
                        )}
                      </div>

                      <CardHeader className="gap-3">
                        <CardTitle className="text-xl line-clamp-2 leading-snug">
                          {course.title}
                        </CardTitle>
                        
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className={getDifficultyColor(course.difficulty)}>
                            <Signal className="w-3 h-3 mr-1" />
                            {course.difficulty}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {course.duration}
                          </Badge>
                        </div>

                        <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                          {course.description}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <Button variant="secondary" className="w-full" data-testid={`button-enroll-${course.id}`}>
                          View Course
                        </Button>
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
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No courses found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Try adjusting your filters or search query
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setDifficultyFilter("all");
                    setTypeFilter("all");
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
    </div>
  );
}
