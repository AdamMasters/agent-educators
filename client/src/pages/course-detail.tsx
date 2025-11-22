import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { BookOpen, Clock, Signal, CheckCircle2, Circle, ArrowLeft } from "lucide-react";
import type { Course, Module, Enrollment } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

export default function CourseDetail() {
  const [, params] = useRoute("/courses/:id");
  const courseId = params?.id;
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const { data: course, isLoading: courseLoading } = useQuery<Course>({
    queryKey: ["/api/courses", courseId],
    enabled: !!courseId,
  });

  const { data: modules, isLoading: modulesLoading } = useQuery<Module[]>({
    queryKey: ["/api/courses", courseId, "modules"],
    enabled: !!courseId,
  });

  const { data: enrollment, isLoading: enrollmentLoading } = useQuery<Enrollment | null>({
    queryKey: ["/api/enrollments", courseId],
    enabled: !!courseId && isAuthenticated,
    retry: false,
  });

  const enrollMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/enrollments", { courseId });
    },
    onSuccess: () => {
      toast({
        title: "Enrolled successfully!",
        description: "You can now access all course materials.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/enrollments"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to enroll in courses.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Enrollment failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Redirect to login if trying to access protected course
  useEffect(() => {
    if (!authLoading && !isAuthenticated && enrollment === null) {
      // Not logged in and no enrollment - they can still view course info
    }
  }, [authLoading, isAuthenticated, enrollment]);

  if (courseLoading || !course) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <Skeleton className="h-10 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <div>
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isEnrolled = !!enrollment;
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
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link href="/courses">
            <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-to-courses">
              <ArrowLeft className="w-4 h-4" />
              Back to Courses
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Course Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Course Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className={getDifficultyColor(course.difficulty)}>
                  <Signal className="w-3 h-3 mr-1" />
                  {course.difficulty}
                </Badge>
                <Badge variant="outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {course.duration}
                </Badge>
                {course.isPremium ? (
                  <Badge className="bg-chart-2 text-white border-0">Premium</Badge>
                ) : (
                  <Badge className="bg-chart-3 text-white border-0">Free</Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{course.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">{course.description}</p>
            </div>

            {/* Progress (if enrolled) */}
            {isEnrolled && enrollment && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Completion</span>
                    <span className="font-semibold">{enrollment.progress}%</span>
                  </div>
                  <Progress value={enrollment.progress} className="h-2" />
                  {enrollment.completed && (
                    <div className="flex items-center gap-2 text-sm text-chart-3 pt-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="font-medium">Course Completed!</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Course Modules */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Course Modules</h2>
              
              {modulesLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : modules && modules.length > 0 ? (
                <Accordion type="single" collapsible className="space-y-3">
                  {modules.sort((a, b) => a.order - b.order).map((module, index) => (
                    <AccordionItem 
                      key={module.id} 
                      value={module.id}
                      className="border rounded-lg px-4 bg-card"
                    >
                      <AccordionTrigger className="hover:no-underline hover-elevate rounded-lg px-3 -mx-3" data-testid={`accordion-module-${index + 1}`}>
                        <div className="flex items-center gap-4 text-left">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-base">{module.title}</div>
                            {module.duration && (
                              <div className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {module.duration}
                              </div>
                            )}
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-3 pt-4 pb-2">
                        <div className="prose prose-sm max-w-none text-muted-foreground">
                          {module.content}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <Card className="p-8">
                  <div className="text-center text-muted-foreground">
                    <Circle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No modules available yet</p>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {isEnrolled ? "Continue Learning" : "Enroll in Course"}
                </CardTitle>
                <CardDescription>
                  {isEnrolled 
                    ? "Access all course materials and track your progress" 
                    : course.isPremium 
                      ? "Premium course with exclusive content" 
                      : "Free course - start learning today"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEnrolled ? (
                  <>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">{enrollment?.progress || 0}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Modules</span>
                        <span className="font-semibold">{modules?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration</span>
                        <span className="font-semibold">{course.duration}</span>
                      </div>
                    </div>
                    <Button className="w-full" size="lg" data-testid="button-continue-learning">
                      Continue Learning
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{modules?.length || 0} modules</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Signal className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{course.difficulty} level</span>
                      </div>
                    </div>
                    {!isAuthenticated ? (
                      <Button 
                        asChild 
                        className="w-full" 
                        size="lg"
                        data-testid="button-login-to-enroll"
                      >
                        <a href="/api/login">Log In to Enroll</a>
                      </Button>
                    ) : (
                      <Button 
                        className="w-full" 
                        size="lg"
                        onClick={() => enrollMutation.mutate()}
                        disabled={enrollMutation.isPending}
                        data-testid="button-enroll-now"
                      >
                        {enrollMutation.isPending ? "Enrolling..." : course.isPremium ? "Enroll - Premium" : "Enroll for Free"}
                      </Button>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
