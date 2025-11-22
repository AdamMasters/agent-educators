import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { Search, ExternalLink, Sparkles } from "lucide-react";
import type { Tool } from "@shared/schema";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Toolbox() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [pricingFilter, setPricingFilter] = useState<string>("all");

  const { data: tools, isLoading } = useQuery<Tool[]>({
    queryKey: ["/api/tools"],
  });

  const categories = ["all", "Content Creation", "Assessment & Feedback", "Lesson Planning", "Student Engagement", "Administrative Tasks", "Professional Development"];

  const filteredTools = tools?.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || tool.category === categoryFilter;
    const matchesPricing = pricingFilter === "all" || tool.pricingModel === pricingFilter;
    return matchesSearch && matchesCategory && matchesPricing;
  });

  const getPricingColor = (pricing: string) => {
    switch (pricing.toLowerCase()) {
      case "free": return "bg-chart-3/10 text-chart-3 border-chart-3/20";
      case "freemium": return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "paid": return "bg-chart-2/10 text-chart-2 border-chart-2/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-start gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-primary mt-1" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">AI Toolbox</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Discover curated AI tools for every aspect of teaching. From content creation to assessment, find the perfect tool for your needs.
              </p>
            </div>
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
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-tools"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-64" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={pricingFilter} onValueChange={setPricingFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-pricing">
                <SelectValue placeholder="Pricing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pricing</SelectItem>
                <SelectItem value="Free">Free</SelectItem>
                <SelectItem value="Freemium">Freemium</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <CardHeader className="gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : filteredTools && filteredTools.length > 0 ? (
            <>
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {filteredTools.length} {filteredTools.length === 1 ? "tool" : "tools"}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map((tool) => (
                  <Card key={tool.id} className="hover-elevate active-elevate-2" data-testid={`card-tool-${tool.id}`}>
                    <CardHeader className="gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-8 h-8 text-primary" />
                        </div>
                        <Badge variant="outline" className={getPricingColor(tool.pricingModel)}>
                          {tool.pricingModel}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <CardTitle className="text-xl">{tool.name}</CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {tool.category}
                        </Badge>
                      </div>

                      <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                        {tool.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {tool.features && tool.features.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Key Features</h4>
                          <ul className="space-y-1 text-sm">
                            {tool.features.slice(0, 3).map((feature, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {tool.bestFor && (
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold">Best for:</span> {tool.bestFor}
                        </p>
                      )}

                      <Button 
                        asChild 
                        variant="outline" 
                        className="w-full gap-2"
                        data-testid={`button-visit-${tool.id}`}
                      >
                        <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer">
                          Visit Tool
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No tools found</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Try adjusting your filters or search query
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCategoryFilter("all");
                    setPricingFilter("all");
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
