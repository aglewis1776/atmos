"use client";
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Star } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { AlertRefinement } from '@/components/premium/alert-refinement';

const symptoms = ["Headache", "Joint Pain", "Fatigue", "Brain Fog", "Nausea"];

const SymptomRating = ({ rating, onRatingChange }: { rating: number; onRatingChange: (rating: number) => void }) => {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((value) => (
        <button key={value} type="button" onClick={() => onRatingChange(value)} className="focus:outline-none focus:ring-2 focus:ring-ring rounded-full p-1">
          <Star className={cn(
            "w-8 h-8 transition-colors",
            value <= rating ? "text-accent fill-accent" : "text-muted-foreground/30"
          )} />
        </button>
      ))}
    </div>
  );
};

export function JournalEntryForm() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [symptomRatings, setSymptomRatings] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');

  const handleRatingChange = (symptom: string, rating: number) => {
    setSymptomRatings(prev => ({ ...prev, [symptom]: rating }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would submit this data to a server.
    // For now, we can just log it.
    console.log({
      date,
      symptomRatings,
      notes
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Date &amp; Time</CardTitle>
        </CardHeader>
        <CardContent>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date &amp;&amp; "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Symptom Intensity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {symptoms.map(symptom => (
            <div key={symptom} className="flex items-center justify-between">
              <Label htmlFor={symptom} className="text-lg">{symptom}</Label>
              <SymptomRating rating={symptomRatings[symptom] || 0} onRatingChange={(rating) => handleRatingChange(symptom, rating)} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What Helped?</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea 
            placeholder="e.g., Drinking extra water, using a heating pad..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      <AlertRefinement notes={notes} />
      
      <Button type="submit" className="w-full" size="lg">Save Entry</Button>
    </form>
  );
}
