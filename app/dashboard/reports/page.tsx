"use client"

import { useState, useMemo } from "react"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Download, Filter, FileText } from "lucide-react"

export default function ReportsPage() {
  const { entries } = useData()
  const [searchQuery, setSearchQuery] = useState("")
  const [methodFilter, setMethodFilter] = useState<string>("all")

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        entry.cropType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.processingMethod.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesMethod = methodFilter === "all" || entry.processingMethod === methodFilter
      return matchesSearch && matchesMethod
    })
  }, [entries, searchQuery, methodFilter])

  const methodColor: Record<string, string> = {
    Composting: "bg-chart-1 text-primary-foreground",
    Biofuel: "bg-chart-2 text-foreground",
    Recycling: "bg-chart-3 text-primary-foreground",
  }

  const handleExport = () => {
    const csv = [
      ["Crop Type", "Waste Amount (kg)", "Processing Method", "Carbon Credits", "Date"],
      ...filteredEntries.map((e) => [
        e.cropType,
        e.wasteAmount.toString(),
        e.processingMethod,
        e.carbonCredits.toString(),
        e.date,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "carbon-credits-report.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Reports</h1>
          <p className="text-muted-foreground">View and export all waste data submissions</p>
        </div>
        <Button onClick={handleExport} className="w-full sm:w-auto">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Filter className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by crop type or method..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={methodFilter} onValueChange={setMethodFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="Composting">Composting</SelectItem>
                <SelectItem value="Biofuel">Biofuel</SelectItem>
                <SelectItem value="Recycling">Recycling</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Waste Data Submissions
          </CardTitle>
          <CardDescription>
            Showing {filteredEntries.length} of {entries.length} entries
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-semibold">No entries found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Crop Type</TableHead>
                    <TableHead className="text-right">Waste Amount</TableHead>
                    <TableHead>Processing Method</TableHead>
                    <TableHead className="text-right">Carbon Credits</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEntries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">{entry.cropType}</TableCell>
                      <TableCell className="text-right">
                        {entry.wasteAmount.toLocaleString()} kg
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={methodColor[entry.processingMethod]}
                        >
                          {entry.processingMethod}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium text-primary">
                        {entry.carbonCredits.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Waste (Filtered)</div>
            <div className="text-2xl font-bold">
              {filteredEntries.reduce((sum, e) => sum + e.wasteAmount, 0).toLocaleString()} kg
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Total Credits (Filtered)</div>
            <div className="text-2xl font-bold text-primary">
              {filteredEntries.reduce((sum, e) => sum + e.carbonCredits, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground">Entries Shown</div>
            <div className="text-2xl font-bold">{filteredEntries.length}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
