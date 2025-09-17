"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, TrendingUp, TrendingDown, Package, ArrowUpCircle, ArrowDownCircle } from "lucide-react"

interface StockMovementsProps {
  products: any[]
}

export function StockMovements({ products }: StockMovementsProps) {
  // Datos simulados de movimientos de stock
  const [movements] = useState([
    {
      id: 1,
      productId: 1,
      type: "entrada",
      quantity: 20,
      reason: "Compra a proveedor",
      date: "2024-01-15",
      user: "Admin",
      notes: "Reposición mensual",
    },
    {
      id: 2,
      productId: 1,
      type: "salida",
      quantity: 5,
      reason: "Uso en tratamiento",
      date: "2024-01-14",
      user: "Ana López",
      notes: "Masaje relajante - Cliente María González",
    },
    {
      id: 3,
      productId: 2,
      type: "entrada",
      quantity: 15,
      reason: "Compra a proveedor",
      date: "2024-01-12",
      user: "Admin",
      notes: "Nuevo lote recibido",
    },
    {
      id: 4,
      productId: 2,
      type: "salida",
      quantity: 7,
      reason: "Venta directa",
      date: "2024-01-10",
      user: "Sofia Martín",
      notes: "Venta al cliente Carlos Ruiz",
    },
    {
      id: 5,
      productId: 1,
      type: "ajuste",
      quantity: -2,
      reason: "Ajuste de inventario",
      date: "2024-01-08",
      user: "Admin",
      notes: "Corrección por producto dañado",
    },
  ])

  const getProductName = (productId: number) => {
    const product = products.find((p) => p.id === productId)
    return product?.name || "Producto no encontrado"
  }

  const getMovementBadge = (type: string, quantity: number) => {
    switch (type) {
      case "entrada":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800 gap-1">
            <ArrowUpCircle className="h-3 w-3" />
            Entrada (+{quantity})
          </Badge>
        )
      case "salida":
        return (
          <Badge variant="secondary" className="bg-red-100 text-red-800 gap-1">
            <ArrowDownCircle className="h-3 w-3" />
            Salida (-{quantity})
          </Badge>
        )
      case "ajuste":
        return (
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800 gap-1">
            <Package className="h-3 w-3" />
            Ajuste ({quantity > 0 ? "+" : ""}
            {quantity})
          </Badge>
        )
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES")
  }

  // Estadísticas de movimientos
  const totalEntradas = movements.filter((m) => m.type === "entrada").reduce((sum, m) => sum + m.quantity, 0)
  const totalSalidas = movements.filter((m) => m.type === "salida").reduce((sum, m) => sum + m.quantity, 0)
  const totalAjustes = movements.filter((m) => m.type === "ajuste").length

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Entradas</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{totalEntradas}</div>
            <p className="text-xs text-muted-foreground">Unidades recibidas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Salidas</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalSalidas}</div>
            <p className="text-xs text-muted-foreground">Unidades utilizadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ajustes</CardTitle>
            <Package className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{totalAjustes}</div>
            <p className="text-xs text-muted-foreground">Correcciones realizadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEntradas - totalSalidas}</div>
            <p className="text-xs text-muted-foreground">Diferencia neta</p>
          </CardContent>
        </Card>
      </div>

      {/* Movements Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Movimientos de Stock</CardTitle>
              <CardDescription>Historial de entradas, salidas y ajustes de inventario</CardDescription>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Movimiento
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Producto</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Notas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {movements.map((movement) => (
                  <TableRow key={movement.id}>
                    <TableCell>
                      <div className="font-medium">{formatDate(movement.date)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{getProductName(movement.productId)}</div>
                    </TableCell>
                    <TableCell>{getMovementBadge(movement.type, movement.quantity)}</TableCell>
                    <TableCell>
                      <div className="text-sm">{movement.reason}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{movement.user}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">{movement.notes}</div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
