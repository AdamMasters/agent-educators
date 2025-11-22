import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BookOpen, Award, Share2, Sparkles, CheckCircle2 } from "lucide-react";

export default function Landing() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-2/10 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Transform Your Teaching with AI</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
              Build AI Agents That Transform Education
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Join hundreds of educators mastering AI agent creation. Learn step-by-step, build custom tutors 
              for your curriculum, and share with a thriving community.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button asChild size="lg" className="min-h-12 px-8 text-base" data-testid="button-get-started">
                <a href="/api/login">Get Started Free</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-12 px-8 text-base" data-testid="button-explore">
                <a href="#features">Explore Features</a>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-chart-3" />
                <span>Free to Start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-chart-3" />
                <span>Expert-Led Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-chart-3" />
                <span>Active Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From beginner courses to advanced agent building, we've got you covered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Step-by-Step Courses</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Master AI agent creation with expert-led courses designed specifically for educators. 
                  Learn at your own pace with practical, hands-on lessons.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle className="text-2xl">Custom Curriculum Agents</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Build AI tutors tailored to your specific subject matter and exam boards. 
                  GCSE, A-Level, IB, and more - we support them all.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
                  <Share2 className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-2xl">Vibrant Community</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Connect with innovative educators worldwide. Share agents, exchange ideas, 
                  and collaborate on the future of AI-powered teaching.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4">
                  <GraduationCap className="w-6 h-6 text-chart-4" />
                </div>
                <CardTitle className="text-2xl">AI Toolbox Directory</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Discover curated AI tools for every teaching need. From content creation 
                  to assessment, find the perfect tool for your workflow.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Agent Gallery</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Browse hundreds of pre-built AI agents created by fellow educators. 
                  Get inspired and adapt successful agents to your needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle className="text-2xl">Expert Resources</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Access templates, prompt libraries, and guides. Everything you need 
                  to create professional AI agents that enhance learning.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Your Journey to AI Mastery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to transform your teaching with AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold flex items-center justify-center mx-auto">
                1
              </div>
              <h3 className="text-2xl font-semibold">Learn the Fundamentals</h3>
              <p className="text-muted-foreground leading-relaxed">
                Start with our beginner-friendly course covering AI basics, prompt engineering, 
                and educational applications.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-chart-2 text-white text-2xl font-bold flex items-center justify-center mx-auto">
                2
              </div>
              <h3 className="text-2xl font-semibold">Build Your First Agent</h3>
              <p className="text-muted-foreground leading-relaxed">
                Follow step-by-step tutorials to create a custom AI tutor aligned with 
                your curriculum and teaching style.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-chart-3 text-white text-2xl font-bold flex items-center justify-center mx-auto">
                3
              </div>
              <h3 className="text-2xl font-semibold">Share & Collaborate</h3>
              <p className="text-muted-foreground leading-relaxed">
                Publish your agent to the gallery, get feedback from peers, and discover 
                new teaching innovations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Ready to Transform Your Teaching?
          </h2>
          <p className="text-xl text-primary-foreground/90 leading-relaxed">
            Join over 500 educators already building AI agents. Start learning today - it's completely free.
          </p>
          <Button 
            asChild 
            size="lg" 
            variant="secondary" 
            className="min-h-12 px-8 text-base"
            data-testid="button-cta-signup"
          >
            <a href="/api/login">Get Started Now</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Agent Educators</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Agent Educators. Empowering educators with AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
