"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Leaf, Recycle, Flame } from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"]

export default function AnalyticsPage() {
  const { entries, totalWaste, totalCarbonCredits } = useData()

  // Calculate carbon credits by processing method
  const creditsByMethod = entries.reduce(
    (acc, entry) => {
      acc[entry.processingMethod] = (acc[entry.processingMethod] || 0) + entry.carbonCredits
      return acc
    },
    {} as Record<string, number>
  )

  const barChartData = Object.entries(creditsByMethod).map(([method, credits]) => ({
    method,
    credits,
  }))

  // Calculate waste distribution by crop type
  const wasteByType = entries.reduce(
    (acc, entry) => {
      acc[entry.cropType] = (acc[entry.cropType] || 0) + entry.wasteAmount
      return acc
    },
    {} as Record<string, number>
  )

  const pieChartData = Object.entries(wasteByType).map(([name, value]) => ({
    name,
    value,
  }))

  // Calculate stats per method
  const methodStats = [
    {
      method: "Composting",
      icon: Leaf,
      entries: entries.filter((e) => e.processingMethod === "Composting").length,
      credits: creditsByMethod["Composting"] || 0,
      color: "bg-chart-1",
    },
    {
      method: "Biofuel",
      icon: Flame,
      entries: entries.filter((e) => e.processingMethod === "Biofuel").length,
      credits: creditsByMethod["Biofuel"] || 0,
      color: "bg-chart-2",
    },
    {
      method: "Recycling",
      icon: Recycle,
      entries: entries.filter((e) => e.processingMethod === "Recycling").length,
      credits: creditsByMethod["Recycling"] || 0,
      color: "bg-chart-3",
    },
  ]

  const avgCreditsPerKg = totalWaste > 0 ? (totalCarbonCredits / totalWaste).toFixed(3) : "0"

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics</h1>
        <p className="text-muted-foreground">
          Detailed insights into your carbon credit generation
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {methodStats.map((stat) => (
          <Card key={stat.method}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.method}
              </CardTitle>
              <div className={`rounded-lg ${stat.color} p-2`}>
                <stat.icon className="h-4 w-4 text-primary-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.credits.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {stat.entries} entries submitted
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Highlight Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-4 pt-6">
          <div className="rounded-full bg-primary/10 p-3">
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Average Credit Generation Rate</p>
            <p className="text-3xl font-bold text-primary">{avgCreditsPerKg} credits/kg</p>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Carbon Credits by Processing Method</CardTitle>
            <CardDescription>Total credits generated per method</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis type="number" className="text-xs fill-muted-foreground" />
                  <YAxis
                    type="category"
                    dataKey="method"
                    className="text-xs fill-muted-foreground"
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                    formatter={(value: number) => [`${value.toLocaleString()} credits`, "Carbon Credits"]}
                  />
                  <Bar dataKey="credits" radius={[0, 4, 4, 0]}>
                    {barChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Waste Distribution by Crop Type</CardTitle>
            <CardDescription>Proportion of waste from each crop</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {pieChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                    formatter={(value: number) => [`${value.toLocaleString()} kg`, "Waste Amount"]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Processing Method Summary</CardTitle>
          <CardDescription>Detailed breakdown of each processing method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 text-left font-medium text-muted-foreground">Method</th>
                  <th className="py-3 text-right font-medium text-muted-foreground">Entries</th>
                  <th className="py-3 text-right font-medium text-muted-foreground">
                    Total Waste (kg)
                  </th>
                  <th className="py-3 text-right font-medium text-muted-foreground">
                    Total Credits
                  </th>
                  <th className="py-3 text-right font-medium text-muted-foreground">Efficiency</th>
                </tr>
              </thead>
              <tbody>
                {["Composting", "Biofuel", "Recycling"].map((method) => {
                  const methodEntries = entries.filter((e) => e.processingMethod === method)
                  const waste = methodEntries.reduce((sum, e) => sum + e.wasteAmount, 0)
                  const credits = methodEntries.reduce((sum, e) => sum + e.carbonCredits, 0)
                  const efficiency = waste > 0 ? (credits / waste).toFixed(2) : "0"

                  return (
                    <tr key={method} className="border-b border-border last:border-0">
                      <td className="py-3 font-medium">{method}</td>
                      <td className="py-3 text-right">{methodEntries.length}</td>
                      <td className="py-3 text-right">{waste.toLocaleString()}</td>
                      <td className="py-3 text-right font-medium text-primary">
                        {credits.toLocaleString()}
                      </td>
                      <td className="py-3 text-right">{efficiency}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
