/**
 * IndexedDB store for scatter CSV files.
 * Files are stored under their natural key: "{run_id}.csv"
 * All other versions are deleted when a new file is saved.
 */

const DB_NAME = 'scatter-cache'
const STORE_NAME = 'csv-files'
const DB_VERSION = 1

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE_NAME)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

/** Returns the CSV text stored as "{run_id}.csv", or null if not found. */
export async function readCSV(runId: number): Promise<string | null> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const req = tx.objectStore(STORE_NAME).get(`${runId}.csv`)
    req.onsuccess = () => resolve((req.result as string) ?? null)
    req.onerror = () => reject(req.error)
  })
}

/**
 * Saves CSV text as "{run_id}.csv" and deletes any other version files
 * so only the latest copy is kept on disk.
 */
export async function writeCSV(runId: number, csv: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)

    // Collect all existing keys, delete those that are not the new file
    const allKeysReq = store.getAllKeys()
    allKeysReq.onsuccess = () => {
      const keys = allKeysReq.result as string[]
      const newKey = `${runId}.csv`
      for (const key of keys) {
        if (key !== newKey) store.delete(key)
      }
      store.put(csv, newKey)
    }

    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
