"use client"

import { useState } from "react"
import { useData } from "@/lib/data-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Leaf, Info, Loader2 } from "lucide-react"
import { toast } from "sonner"

const cropTypes = [
  "Wheat",
  "Rice",
  "Corn",
  "Sugarcane",
  "Cotton",
  "Soybean",
  "Barley",
  "Oats",
  "Potato",
  "Other",
]

const processingMethods = [
  { value: "Composting", description: "Organic decomposition (0.5 credits/kg)" },
  { value: "Biofuel", description: "Energy conversion (0.8 credits/kg)" },
  { value: "Recycling", description: "Material recovery (0.3 credits/kg)" },
]

export default function AddWastePage() {
  const { addEntry } = useData()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    cropType: "",
    wasteAmount: "",
    processingMethod: "" as "Composting" | "Biofuel" | "Recycling" | "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.cropType || !formData.wasteAmount || !formData.processingMethod) {
      toast.error("Please fill in all fields")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800))

    addEntry({
      cropType: formData.cropType,
      wasteAmount: Number(formData.wasteAmount),
      processingMethod: formData.processingMethod as "Composting" | "Biofuel" | "Recycling",
    })

    toast.success("Waste data added successfully!", {
      description: "Carbon credits have been calculated using AI estimation.",
    })

    setFormData({
      cropType: "",
      wasteAmount: "",
      processingMethod: "",
    })

    setIsSubmitting(false)
  }

  // Estimate carbon credits before submission
  const estimatedCredits =
    formData.wasteAmount && formData.processingMethod
      ? (
          Number(formData.wasteAmount) *
          { Composting: 0.5, Biofuel: 0.8, Recycling: 0.3 }[formData.processingMethod]
        ).toFixed(2)
      : null

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Add Waste Data</h1>
        <p className="text-muted-foreground">
          Submit agricultural waste for carbon credit calculation
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            New Waste Entry
          </CardTitle>
          <CardDescription>
            Fill in the details below. AI will estimate your carbon credits.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Crop Type */}
            <div className="space-y-2">
              <Label htmlFor="cropType">Crop Type</Label>
              <Select
                value={formData.cropType}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, cropType: value }))}
              >
                <SelectTrigger id="cropType">
                  <SelectValue placeholder="Select crop type" />
                </SelectTrigger>
                <SelectContent>
                  {cropTypes.map((crop) => (
                    <SelectItem key={crop} value={crop}>
                      {crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Waste Amount */}
            <div className="space-y-2">
              <Label htmlFor="wasteAmount">Waste Amount (kg)</Label>
              <Input
                id="wasteAmount"
                type="number"
                placeholder="Enter waste amount in kilograms"
                value={formData.wasteAmount}
                onChange={(e) => setFormData((prev) => ({ ...prev, wasteAmount: e.target.value }))}
                min="1"
              />
            </div>

            {/* Processing Method */}
            <div className="space-y-2">
              <Label htmlFor="processingMethod">Processing Method</Label>
              <Select
                value={formData.processingMethod}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    processingMethod: value as "Composting" | "Biofuel" | "Recycling",
                  }))
                }
              >
                <SelectTrigger id="processingMethod">
                  <SelectValue placeholder="Select processing method" />
                </SelectTrigger>
                <SelectContent>
                  {processingMethods.map((method) => (
                    <SelectItem key={method.value} value={method.value}>
                      <div className="flex flex-col">
                        <span>{method.value}</span>
                        <span className="text-xs text-muted-foreground">{method.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Estimated Credits Preview */}
            {estimatedCredits && (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Info className="h-4 w-4" />
                  <span className="font-medium">Estimated Carbon Credits</span>
                </div>
                <p className="mt-1 text-2xl font-bold text-primary">{estimatedCredits}</p>
                <p className="text-xs text-muted-foreground">
                  Based on AI-powered estimation algorithm
                </p>
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Leaf className="mr-2 h-4 w-4" />
                  Submit Waste Data
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex gap-4 pt-6">
          <div className="rounded-lg bg-primary/10 p-2 h-fit">
            <Info className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">How Carbon Credits are Calculated</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Our AI analyzes the waste type and processing method to estimate carbon reduction.
              Different processing methods have varying efficiency rates for carbon sequestration.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
