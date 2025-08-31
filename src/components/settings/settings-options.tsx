"use client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

export function SettingsOptions() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Units</CardTitle>
          <CardDescription>Choose your preferred measurement units.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label>Temperature</Label>
            <RadioGroup defaultValue="f" className="flex mt-2 space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="f" id="f" />
                <Label htmlFor="f">Fahrenheit (°F)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="c" id="c" />
                <Label htmlFor="c">Celsius (°C)</Label>
              </div>
            </RadioGroup>
          </div>
          <Separator />
          <div>
            <Label>Barometric Pressure</Label>
            <RadioGroup defaultValue="inHg" className="flex mt-2 space-x-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="inHg" id="inHg" />
                <Label htmlFor="inHg">Inches (inHg)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="hPa" id="hPa" />
                <Label htmlFor="hPa">Hectopascals (hPa)</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Accessibility</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between">
                <Label htmlFor="reduce-motion">Reduce Motion</Label>
                <Switch id="reduce-motion" />
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Research Participation</CardTitle>
            <CardDescription>Contribute your anonymized data to help research weather sensitivities.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between">
                <Label htmlFor="research-opt-in" className="pr-4">Opt-in to Research</Label>
                <Switch id="research-opt-in" />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
