import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { BookOpen, Award, TrendingUp, Users, CheckCircle2, Clock } from "lucide-react";
import type { Enrollment, Agent, Course } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();

  const { data: enrollments, isLoading: enrollmentsLoading } = useQuery<Enrollment[]>({
    queryKey: ["/api/user/enrollments"],
    enabled: isAuthenticated,
  });

  const { data: myAgents, isLoading: agentsLoading } = useQuery<Agent[]>({
    queryKey: ["/api/user/agents"],
    enabled: isAuthenticated,
  });

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [authLoading, isAuthenticated, toast]);

  if (authLoading || enrollmentsLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null; // Will redirect
  }

  const completedCourses = enrollments?.filter((e) => e.completed).length || 0;
  const inProgressCourses = enrollments?.filter((e) => !e.completed).length || 0;
  const approvedAgents = myAgents?.filter((a) => a.status === "approved").length || 0;
  const pendingAgents = myAgents?.filter((a) => a.status === "pending").length || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
            Welcome back, {user.firstName || "Educator"}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Track your progress and manage your AI agents
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs uppercase font-semibold tracking-wide">
                  Enrolled Courses
                </CardDescription>
                <BookOpen className="w-5 h-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{enrollments?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {inProgressCourses} in progress
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs uppercase font-semibold tracking-wide">
                  Completed
                </CardDescription>
                <CheckCircle2 className="w-5 h-5 text-chart-3" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{completedCourses}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {completedCourses > 0 ? "Keep learning!" : "Start your first course"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs uppercase font-semibold tracking-wide">
                  My Agents
                </CardDescription>
                <Award className="w-5 h-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{myAgents?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {approvedAgents} approved, {pendingAgents} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs uppercase font-semibold tracking-wide">
                  Community
                </CardDescription>
                <Users className="w-5 h-5 text-chart-2" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">500+</div>
              <p className="text-xs text-muted-foreground mt-1">
                Educators building
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Courses */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Courses</h2>
              <Link href="/courses">
                <Button variant="outline" size="sm">Browse Courses</Button>
              </Link>
            </div>

            {!enrollments || enrollments.length === 0 ? (
              <Card className="p-12">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">No courses yet</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Start your learning journey by enrolling in a course
                  </p>
                  <Link href="/courses">
                    <Button className="mt-4">Browse Courses</Button>
                  </Link>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {enrollments.map((enrollment) => (
                  <EnrollmentCard key={enrollment.id} enrollment={enrollment} />
                ))}
              </div>
            )}
          </div>

          {/* Right Column - Quick Actions & My Agents */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/gallery/submit">
                  <Button variant="outline" className="w-full justify-start gap-3">
                    <Award className="w-5 h-5" />
                    Submit New Agent
                  </Button>
                </Link>
                <Link href="/courses">
                  <Button variant="outline" className="w-full justify-start gap-3">
                    <BookOpen className="w-5 h-5" />
                    Browse Courses
                  </Button>
                </Link>
                <Link href="/community">
                  <Button variant="outline" className="w-full justify-start gap-3">
                    <Users className="w-5 h-5" />
                    Join Discussions
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">My Agents</h3>
                <Link href="/gallery/submit">
                  <Button variant="ghost" size="sm">Submit</Button>
                </Link>
              </div>

              {agentsLoading ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => (
                    <Skeleton key={i} className="h-24" />
                  ))}
                </div>
              ) : !myAgents || myAgents.length === 0 ? (
                <Card className="p-6">
                  <div className="text-center space-y-3">
                    <Award className="w-10 h-10 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      You haven't submitted any agents yet
                    </p>
                  </div>
                </Card>
              ) : (
                <div className="space-y-3">
                  {myAgents.slice(0, 5).map((agent) => (
                    <Link key={agent.id} href={`/gallery/${agent.id}`}>
                      <Card className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-my-agent-${agent.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm line-clamp-1 mb-1">
                                {agent.name}
                              </h4>
                              <p className="text-xs text-muted-foreground">
                                {agent.subject}
                              </p>
                            </div>
                            <Badge 
                              variant={agent.status === "approved" ? "secondary" : "outline"}
                              className="text-xs flex-shrink-0"
                            >
                              {agent.status}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Enrollment Card Component
function EnrollmentCard({ enrollment }: { enrollment: Enrollment }) {
  const { data: course } = useQuery<Course>({
    queryKey: ["/api/courses", enrollment.courseId],
  });

  if (!course) {
    return (
      <Card>
        <CardContent className="p-6">
          <Skeleton className="h-20 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Link href={`/courses/${course.id}`}>
      <Card className="hover-elevate active-elevate-2 cursor-pointer" data-testid={`card-enrollment-${enrollment.id}`}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg mb-1 line-clamp-1">{course.title}</h3>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <Badge variant="outline" className="text-xs">
                  {course.difficulty}
                </Badge>
              </div>
            </div>
            {enrollment.completed && (
              <Badge className="bg-chart-3 text-white border-0 flex-shrink-0">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Completed
              </Badge>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">{enrollment.progress}%</span>
            </div>
            <Progress value={enrollment.progress} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
