import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Building2 } from "lucide-react";

interface CompanyData {
  name: string;
  revenue: number;
  ebit: number;
  isUserCompany?: boolean;
}

interface BenchmarkChartProps {
  userCompany: CompanyData;
  competitors: CompanyData[];
}

export default function BenchmarkChart({ userCompany, competitors }: BenchmarkChartProps) {
  const chartData = useMemo(() => {
    const allCompanies = [{ ...userCompany, isUserCompany: true }, ...competitors];
    return allCompanies.map(company => ({
      name: company.name,
      revenue: company.revenue,
      ebit: company.ebit,
      isUserCompany: company.isUserCompany || false
    }));
  }, [userCompany, competitors]);

  const averages = useMemo(() => {
    const allCompanies = [userCompany, ...competitors];
    const avgRevenue = allCompanies.reduce((sum, company) => sum + company.revenue, 0) / allCompanies.length;
    const avgEbit = allCompanies.reduce((sum, company) => sum + company.ebit, 0) / allCompanies.length;
    return { revenue: avgRevenue, ebit: avgEbit };
  }, [userCompany, competitors]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-card-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-card-foreground">{label}</p>
          <div className="space-y-1 mt-2">
            <p className="text-sm text-muted-foreground">
              Revenue: <span className="text-foreground font-medium">${payload[0].value.toFixed(1)}M</span>
            </p>
            <p className="text-sm text-muted-foreground">
              EBIT: <span className="text-foreground font-medium">${payload[1]?.value.toFixed(1)}M</span>
            </p>
            {data.isUserCompany && (
              <Badge variant="secondary" className="mt-1">Your Company</Badge>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props: any) => {
    const { payload } = props;
    return (
      <Bar
        {...props}
        fill={payload?.isUserCompany ? "hsl(var(--chart-2))" : "hsl(var(--chart-1))"}
      />
    );
  };

  return (
    <div className="space-y-6">
      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Revenue Comparison
          </CardTitle>
          <CardDescription>
            Total revenue comparison against industry leaders (USD millions)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="horizontal"
                margin={{ top: 20, right: 30, left: 80, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  type="number" 
                  tickFormatter={(value) => `$${value}M`}
                  className="text-muted-foreground"
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  width={70}
                  className="text-muted-foreground text-sm"
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine 
                  x={averages.revenue} 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeDasharray="5 5"
                  label={{ value: `Avg: $${averages.revenue.toFixed(1)}M`, position: "top" }}
                />
                <Bar 
                  dataKey="revenue" 
                  fill="hsl(var(--chart-1))"
                  radius={[0, 4, 4, 0]}
                  shape={(props: any) => {
                    const fill = props.payload?.isUserCompany ? "hsl(var(--chart-2))" : "hsl(var(--chart-1))";
                    return <rect {...props} fill={fill} />;
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* EBIT Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            EBIT Comparison
          </CardTitle>
          <CardDescription>
            Earnings before interest and taxes comparison (USD millions)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="horizontal"
                margin={{ top: 20, right: 30, left: 80, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  type="number" 
                  tickFormatter={(value) => `$${value}M`}
                  className="text-muted-foreground"
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  width={70}
                  className="text-muted-foreground text-sm"
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine 
                  x={averages.ebit} 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeDasharray="5 5"
                  label={{ value: `Avg: $${averages.ebit.toFixed(1)}M`, position: "top" }}
                />
                <Bar 
                  dataKey="ebit" 
                  fill="hsl(var(--chart-1))"
                  radius={[0, 4, 4, 0]}
                  shape={(props: any) => {
                    const fill = props.payload?.isUserCompany ? "hsl(var(--chart-2))" : "hsl(var(--chart-1))";
                    return <rect {...props} fill={fill} />;
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(var(--chart-1))" }}></div>
          <span className="text-muted-foreground">Industry Leaders</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: "hsl(var(--chart-2))" }}></div>
          <span className="text-muted-foreground">Your Company</span>
        </div>
      </div>
    </div>
  );
}