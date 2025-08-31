"use client";
import { useState, useEffect } from 'react';
import { refineAlert } from '@/ai/flows/personalized-alert-refinement';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from "@/hooks/use-toast";

export function AlertRefinement({ notes }: { notes: string }) {
  const [refinedAlert, setRefinedAlert] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRefine = async () => {
    if (!notes) {
        toast({
          variant: "destructive",
          title: "Notes are empty",
          description: "Please enter some notes about what helped.",
        });
        return;
    }
    setIsLoading(true);
    setRefinedAlert('');
    try {
      const result = await refineAlert({
        weatherForecast: "Upcoming: Rapid pressure drop from 30.1 inHg to 29.8 inHg over the next 6 hours. Temperature stable at 65°F.",
        userNotes: notes,
        symptoms: "Headache, Joint Pain"
      });
      setRefinedAlert(result.refinedAlert);
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate insights. Please try again.",
      });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!notes) {
      setRefinedAlert('');
    }
  }, [notes]);

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <CardTitle>Premium Insight: Refine Your Alerts</CardTitle>
        </div>
        <CardDescription>Use your notes to create smarter alerts for the future.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleRefine} disabled={isLoading || !notes}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Generate Personalized Alert Tip
        </Button>
        {refinedAlert &amp;&amp; (
          <Alert variant="default" className="bg-background/80">
            <Sparkles className="h-4 w-4" />
            <AlertTitle>Suggestion for your next alert:</AlertTitle>
            <AlertDescription>{refinedAlert}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
