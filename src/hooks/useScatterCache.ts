import { useState, useEffect } from 'react'
import Papa from 'papaparse'
import { endpoints } from '../api/endpoints'
import { readCSV, writeCSV } from '../lib/scatterFileStore'

export interface ScatterPoint {
  lat: number
  lon: number
  area: number
  price: number
}

function parseCSV(csv: string): ScatterPoint[] {
  const { data } = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  })
  return data
    .map((row) => ({
      lat:   parseFloat(row['tọa độ x']),
      lon:   parseFloat(row['tọa độ y']),
      area:  parseFloat(row['diện tích']),
      price: parseFloat(row['giá/m2']),
    }))
    .filter((p) => !isNaN(p.lat) && !isNaN(p.lon))
}

export function useScatterCache() {
  const [points, setPoints] = useState<ScatterPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        // 1. Check current version from the server
        const { data: { run_id } } = await endpoints.eda.scatterVersion()

        // 2. Try to load "{run_id}.csv" from IndexedDB
        const cached = await readCSV(run_id)

        if (cached !== null) {
          // File already exists locally — parse and use it directly
          if (!cancelled) {
            setPoints(parseCSV(cached))
            setLoading(false)
          }
          return
        }

        // 3. Version changed (or first run) — fetch the CSV from the API
        const { data: csvText } = await endpoints.eda.scatterFile()

        // 4. Persist as "{run_id}.csv", old versions are deleted automatically
        await writeCSV(run_id, csvText)

        if (!cancelled) {
          setPoints(parseCSV(csvText))
          setLoading(false)
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Lỗi tải scatter data')
          setLoading(false)
        }
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  return { points, loading, error }
}
