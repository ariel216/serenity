"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Package, AlertTriangle, TrendingUp } from "lucide-react"
import { ProductList } from "@/components/inventory/product-list"
import { ProductForm } from "@/components/inventory/product-form"
import { SupplierManagement } from "@/components/inventory/supplier-management"
import { StockMovements } from "@/components/inventory/stock-movements"
import mockData from "@/lib/mock-data.json"

export default function InventoryPage() {
  const [showForm, setShowForm] = useState(false)
  const [products] = useState(mockData.products)

  // Estadísticas de inventario
  const totalProducts = products.length
  const lowStockProducts = products.filter((p) => p.currentStock <= p.minStock).length
  const totalValue = products.reduce((sum, p) => sum + p.currentStock * p.unitPrice, 0)
  const averageStock = products.reduce((sum, p) => sum + p.currentStock, 0) / products.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Inventario</h1>
          <p className="text-muted-foreground">Administra productos, stock y proveedores</p>
        </div>
        <Button className="gap-2" onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4" />
          Nuevo Producto
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">En inventario</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Bajo</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{lowStockProducts}</div>
            <p className="text-xs text-muted-foreground">Requieren reposición</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{totalValue.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">Inventario actual</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Promedio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(averageStock)}</div>
            <p className="text-xs text-muted-foreground">Unidades por producto</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="products" className="space-y-4">
        <TabsList>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="movements">Movimientos</TabsTrigger>
          <TabsTrigger value="suppliers">Proveedores</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4">
          <ProductList products={products} onNewProduct={() => setShowForm(true)} />
        </TabsContent>

        <TabsContent value="movements" className="space-y-4">
          <StockMovements products={products} />
        </TabsContent>

        <TabsContent value="suppliers" className="space-y-4">
          <SupplierManagement />
        </TabsContent>
      </Tabs>

      {/* Product Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-h-[90vh] overflow-y-auto">
            <ProductForm
              onSubmit={(data) => {
                console.log("Nuevo producto:", data)
                setShowForm(false)
              }}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
