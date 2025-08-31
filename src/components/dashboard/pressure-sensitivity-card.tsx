import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PressureSensitivityCard() {
  const score = 7; // Mock data
  const level = score > 7 ? "High" : score > 3 ? "Moderate" : "Low";
  const advice = "Rapid pressure drop expected overnight. Last time, you noted that 'drinking extra water' helped.";

  const cardColor = cn({
    "bg-risk-low border-risk-low": level === "Low",
    "bg-risk-moderate border-risk-moderate": level === "Moderate",
    "bg-risk-high border-risk-high": level === "High",
  });
  
  const textColor = cn({
    "text-risk-low-foreground": level === "Low",
    "text-risk-moderate-foreground": level === "Moderate",
    "text-risk-high-foreground": level === "High",
  });

  return (
    <Card className={cn("text-center", cardColor)}>
      <CardHeader>
        <CardTitle className={cn("text-lg font-semibold", textColor)}>Pressure Sensitivity Index</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-center">
          <p className={cn("text-7xl font-bold", textColor)}>{score}</p>
          <p className={cn("text-2xl font-semibold ml-2", textColor)}>/ 10</p>
        </div>
        <p className={cn("text-xl font-medium mt-2", textColor)}>{level}</p>
        <CardDescription className={cn("mt-4 text-base", textColor)}>
          {advice}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
