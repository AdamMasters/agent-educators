import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { ArrowLeft, Send, Info } from "lucide-react";
import { insertAgentSchema, type InsertAgent } from "@shared/schema";
import { useEffect } from "react";

export default function SubmitAgent() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

  const form = useForm<InsertAgent>({
    resolver: zodResolver(insertAgentSchema),
    defaultValues: {
      creatorId: "",
      name: "",
      subject: "",
      examBoard: "",
      description: "",
      platform: "",
      agentUrl: "",
      tags: [],
    },
  });

  // Set creatorId when user is loaded
  useEffect(() => {
    if (user) {
      form.setValue("creatorId", user.id);
    }
  }, [user, form]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please log in to submit an agent.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isLoading, isAuthenticated, toast]);

  const submitMutation = useMutation({
    mutationFn: async (data: InsertAgent) => {
      // Parse tags from comma-separated string
      const tagsArray = typeof data.tags === "string" 
        ? (data.tags as string).split(",").map(t => t.trim()).filter(Boolean)
        : data.tags;
      
      return await apiRequest("POST", "/api/agents", {
        ...data,
        tags: tagsArray,
      });
    },
    onSuccess: () => {
      toast({
        title: "Agent submitted!",
        description: "Your agent is pending approval and will be visible in the gallery soon.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/agents"] });
      setLocation("/gallery");
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Submission failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertAgent) => {
    submitMutation.mutate(data);
  };

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <p className="text-muted-foreground">Loading...</p>
    </div>;
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b bg-muted/30">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <Link href="/gallery">
            <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back-to-gallery">
              <ArrowLeft className="w-4 h-4" />
              Back to Gallery
            </Button>
          </Link>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Submit Your Agent</h1>
            <p className="text-lg text-muted-foreground">
              Share your AI agent with the community. It will be reviewed before appearing in the gallery.
            </p>
          </div>

          <Card className="border-l-4 border-l-primary bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <p className="font-medium">Submission Guidelines</p>
                  <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Ensure your agent is curriculum-aligned and educationally valuable</li>
                    <li>Provide clear, detailed descriptions</li>
                    <li>Test your agent before submission</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Agent Details</CardTitle>
                  <CardDescription>Basic information about your AI agent</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Agent Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., GCSE Biology Tutor"
                            {...field}
                            data-testid="input-agent-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Biology, Mathematics"
                              {...field}
                              data-testid="input-subject"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="examBoard"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Exam Board</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., GCSE, A-Level, IB"
                              {...field}
                              data-testid="input-exam-board"
                            />
                          </FormControl>
                          <FormDescription>Optional</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description *</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe what your agent does, its key features, and how it helps students..."
                            className="min-h-32"
                            {...field}
                            data-testid="textarea-description"
                          />
                        </FormControl>
                        <FormDescription>
                          Provide a detailed description to help other educators understand your agent
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="platform"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Platform *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-platform">
                                <SelectValue placeholder="Select platform" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Custom GPT">Custom GPT</SelectItem>
                              <SelectItem value="Claude Project">Claude Project</SelectItem>
                              <SelectItem value="Gemini">Gemini</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="agentUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Agent URL</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://..."
                              type="url"
                              {...field}
                              data-testid="input-agent-url"
                            />
                          </FormControl>
                          <FormDescription>Optional</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tags</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Revision, Assessment, Practical, etc. (comma-separated)"
                            {...field}
                            value={Array.isArray(field.value) ? field.value.join(", ") : field.value}
                            data-testid="input-tags"
                          />
                        </FormControl>
                        <FormDescription>
                          Add relevant tags separated by commas
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitMutation.isPending}
                  className="gap-2"
                  data-testid="button-submit"
                >
                  {submitMutation.isPending ? "Submitting..." : "Submit Agent"}
                  <Send className="w-4 h-4" />
                </Button>
                <Link href="/gallery">
                  <Button type="button" variant="outline" size="lg">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
