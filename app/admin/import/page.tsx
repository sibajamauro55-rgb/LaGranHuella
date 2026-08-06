"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Upload, Loader2, FileSpreadsheet } from "lucide-react"

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000/api/v1"

export default function AdminImportPage() {
  const { toast } = useToast()
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    created: number
    updated: number
    errors: string[]
    total_rows: number
  } | null>(null)

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    setResult(null)
    try {
      const fd = new FormData()
      fd.append("file", file)
      const res = await fetch(`${API_BASE}/imports/products/csv`, {
        method: "POST",
        body: fd,
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.detail || res.statusText)
      }
      const data = await res.json()
      setResult(data)
      toast({
        title: "Importación completada",
        description: `${data.created} creados, ${data.updated} actualizados`,
      })
    } catch (err) {
      toast({
        title: "Error al importar",
        description: err instanceof Error ? err.message : "Falló",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Importar productos</h1>
        <p className="text-muted-foreground">
          Carga masiva desde CSV (UTF-8). Columnas: name, price, stock, category, pet,
          description, slug, original_price, image, tags
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileSpreadsheet className="h-5 w-5" />
            Archivo CSV
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm"
          />
          <Button onClick={handleUpload} disabled={!file || loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Importando…
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Importar
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resultado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              Filas procesadas: <strong>{result.total_rows}</strong>
            </p>
            <p>
              Creados: <strong className="text-green-600">{result.created}</strong>
            </p>
            <p>
              Actualizados: <strong className="text-blue-600">{result.updated}</strong>
            </p>
            {result.errors.length > 0 && (
              <div className="mt-4">
                <p className="font-medium text-destructive mb-2">
                  Errores ({result.errors.length}):
                </p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground max-h-48 overflow-y-auto">
                  {result.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Ejemplo de CSV</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-muted p-3 rounded overflow-x-auto">
{`name,price,stock,category,pet,description,tags
Collar Reflectante,199,50,Accesorios,dog,Collar de alta visibilidad,collar|seguridad
Cama Ortopédica,549,30,Camas y Rascadores,cat,Cama con memoria,cama|confort`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
