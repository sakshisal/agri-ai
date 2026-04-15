"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface WasteEntry {
  id: string
  cropType: string
  wasteAmount: number
  processingMethod: "Composting" | "Biofuel" | "Recycling"
  carbonCredits: number
  date: string
}

interface DataContextType {
  entries: WasteEntry[]
  addEntry: (entry: Omit<WasteEntry, "id" | "carbonCredits" | "date">) => void
  totalWaste: number
  totalCarbonCredits: number
  totalEntries: number
}

const DataContext = createContext<DataContextType | undefined>(undefined)

// Carbon credit calculation based on processing method
function calculateCarbonCredits(wasteAmount: number, method: string): number {
  const rates: Record<string, number> = {
    Composting: 0.5,
    Biofuel: 0.8,
    Recycling: 0.3,
  }
  return Number((wasteAmount * (rates[method] || 0.5)).toFixed(2))
}

// Sample initial data
const initialEntries: WasteEntry[] = [
  {
    id: "1",
    cropType: "Wheat",
    wasteAmount: 1500,
    processingMethod: "Composting",
    carbonCredits: 750,
    date: "2026-03-28",
  },
  {
    id: "2",
    cropType: "Rice",
    wasteAmount: 2200,
    processingMethod: "Biofuel",
    carbonCredits: 1760,
    date: "2026-03-27",
  },
  {
    id: "3",
    cropType: "Corn",
    wasteAmount: 800,
    processingMethod: "Recycling",
    carbonCredits: 240,
    date: "2026-03-26",
  },
  {
    id: "4",
    cropType: "Sugarcane",
    wasteAmount: 3000,
    processingMethod: "Biofuel",
    carbonCredits: 2400,
    date: "2026-03-25",
  },
  {
    id: "5",
    cropType: "Cotton",
    wasteAmount: 1200,
    processingMethod: "Composting",
    carbonCredits: 600,
    date: "2026-03-24",
  },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<WasteEntry[]>(initialEntries)

  const addEntry = (entry: Omit<WasteEntry, "id" | "carbonCredits" | "date">) => {
    const carbonCredits = calculateCarbonCredits(entry.wasteAmount, entry.processingMethod)
    const newEntry: WasteEntry = {
      ...entry,
      id: Date.now().toString(),
      carbonCredits,
      date: new Date().toISOString().split("T")[0],
    }
    setEntries((prev) => [newEntry, ...prev])
  }

  const totalWaste = entries.reduce((sum, e) => sum + e.wasteAmount, 0)
  const totalCarbonCredits = entries.reduce((sum, e) => sum + e.carbonCredits, 0)
  const totalEntries = entries.length

  return (
    <DataContext.Provider
      value={{ entries, addEntry, totalWaste, totalCarbonCredits, totalEntries }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
