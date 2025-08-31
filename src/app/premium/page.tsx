import { AppLayout } from '@/components/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Sparkles } from 'lucide-react';

const PremiumHeader = () => (
    <header className="p-4 flex items-center border-b">
      <h1 className="text-xl font-bold">Atmos Insights</h1>
    </header>
  );

const features = [
    "Automated Correlation Analysis to find your triggers",
    "Personalized Trigger Alerts for proactive management",
    "Predictive Symptom Risk Forecasts",
    "Refined alerts based on what helps you",
];

export default function PremiumPage() {
    return (
        <AppLayout header={<PremiumHeader />} >
            <div className="container mx-auto px-4 py-8 text-center">
                <Sparkles className="w-16 h-16 mx-auto text-primary" />
                <h2 className="text-3xl font-bold mt-4">Unlock Your Personal Insights</h2>
                <p className="text-muted-foreground mt-2 max-w-xl mx-auto">Go beyond tracking and start predicting. Upgrade to Atmos Insights to get AI-powered analysis of your symptoms and weather triggers.</p>
                
                <Card className="mt-8 text-left max-w-md mx-auto">
                    <CardHeader>
                        <CardTitle>Insights Features</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {features.map((feature, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                                <p>{feature}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
                    Upgrade to Insights - $4.99/month
                </Button>
            </div>
        </AppLayout>
    );
}
