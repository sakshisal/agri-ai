"use client"

import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Scale, FileText, TrendingUp, ArrowUpRight } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function DashboardPage() {
  const { entries, totalWaste, totalCarbonCredits, totalEntries } = useData()

  const recentEntries = entries.slice(0, 5)

  // Calculate data for chart
  const chartData = entries.slice(0, 7).reverse().map((entry) => ({
    name: entry.cropType.substring(0, 6),
    credits: entry.carbonCredits,
    waste: entry.wasteAmount / 100,
  }))

  const stats = [
    {
      title: "Total Waste Processed",
      value: `${totalWaste.toLocaleString()} kg`,
      description: "Cumulative agricultural waste",
      icon: Scale,
      trend: "+12.5%",
    },
    {
      title: "Carbon Credits Generated",
      value: totalCarbonCredits.toLocaleString(),
      description: "Based on AI estimation",
      icon: Leaf,
      trend: "+8.2%",
    },
    {
      title: "Total Entries",
      value: totalEntries.toString(),
      description: "Waste data submissions",
      icon: FileText,
      trend: "+3",
    },
    {
      title: "Average Credit Rate",
      value: totalEntries > 0 ? (totalCarbonCredits / totalWaste).toFixed(2) : "0",
      description: "Credits per kg waste",
      icon: TrendingUp,
      trend: "+0.05",
    },
  ]

  const methodColor: Record<string, string> = {
    Composting: "bg-chart-1 text-primary-foreground",
    Biofuel: "bg-chart-2 text-foreground",
    Recycling: "bg-chart-3 text-primary-foreground",
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s your carbon credit overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="rounded-lg bg-primary/10 p-2">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className="flex items-center text-primary">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.trend}
                </span>
                <span className="text-muted-foreground">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Chart */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Carbon Credits Overview</CardTitle>
            <CardDescription>Credits generated per crop type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs fill-muted-foreground" />
                  <YAxis className="text-xs fill-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Bar dataKey="credits" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest waste data submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Crop</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Credits</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="font-medium">{entry.cropType}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={methodColor[entry.processingMethod]}>
                        {entry.processingMethod}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {entry.carbonCredits}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
