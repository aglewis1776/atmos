import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PressureChart } from "@/components/charts/pressure-chart";
import { HumidityChart } from "@/components/charts/humidity-chart";
import { HourlyForecastChart } from "@/components/charts/hourly-forecast-chart";
import { DailyForecastList } from "./daily-forecast-list";

export function ForecastTabs() {
  return (
    <Tabs defaultValue="pressure" className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
        <TabsTrigger value="pressure">Pressure</TabsTrigger>
        <TabsTrigger value="humidity">Humidity</TabsTrigger>
        <TabsTrigger value="hourly">Hourly</TabsTrigger>
        <TabsTrigger value="daily">10-Day</TabsTrigger>
      </TabsList>
      <TabsContent value="pressure">
        <Card>
          <CardHeader><CardTitle>48-Hour Pressure Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <PressureChart />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="humidity">
        <Card>
          <CardHeader><CardTitle>48-Hour Humidity Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HumidityChart />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="hourly">
        <Card>
          <CardHeader><CardTitle>48-Hour Temperature Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <HourlyForecastChart />
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="daily">
        <Card>
          <CardHeader><CardTitle>10-Day Forecast</CardTitle></CardHeader>
          <CardContent className="pt-0">
            <DailyForecastList />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
