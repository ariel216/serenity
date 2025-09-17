"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Building, Mail, Phone, MoreHorizontal, Eye, Edit, Trash2, Package } from "lucide-react"

export function SupplierManagement() {
  // Datos simulados de proveedores
  const [suppliers] = useState([
    {
      id: 1,
      name: "Aromatherapy Supplies",
      contact: "María Fernández",
      email: "maria@aromatherapy.com",
      phone: "+34 666 111 222",
      address: "Calle Lavanda 123, Madrid",
      paymentTerms: "30 días",
      totalOrders: 15,
      totalSpent: 2450.0,
      lastOrder: "2024-01-15",
      status: "active",
      products: ["Aceites esenciales", "Aceites de masaje", "Velas aromáticas"],
    },
    {
      id: 2,
      name: "Beauty Products Co.",
      contact: "Carlos Ruiz",
      email: "carlos@beautyproducts.com",
      phone: "+34 666 333 444",
      address: "Avenida Belleza 456, Barcelona",
      paymentTerms: "15 días",
      totalOrders: 8,
      totalSpent: 1890.0,
      lastOrder: "2024-01-12",
      status: "active",
      products: ["Cremas faciales", "Mascarillas", "Sérums"],
    },
    {
      id: 3,
      name: "Spa Essentials Ltd.",
      contact: "Ana López",
      email: "ana@spaessentials.com",
      phone: "+34 666 555 666",
      address: "Plaza Relajación 789, Valencia",
      paymentTerms: "45 días",
      totalOrders: 12,
      totalSpent: 3200.0,
      lastOrder: "2024-01-08",
      status: "active",
      products: ["Toallas", "Batas", "Equipos de spa"],
    },
    {
      id: 4,
      name: "Natural Cosmetics Inc.",
      contact: "Sofia Martín",
      email: "sofia@naturalcosmetics.com",
      phone: "+34 666 777 888",
      address: "Calle Natural 321, Sevilla",
      paymentTerms: "30 días",
      totalOrders: 5,
      totalSpent: 1150.0,
      lastOrder: "2023-12-20",
      status: "inactive",
      products: ["Cosméticos naturales", "Aceites orgánicos"],
    },
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES")
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge variant="default" className="bg-green-100 text-green-800">
            Activo
          </Badge>
        )
      case "inactive":
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800">
            Inactivo
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  // Estadísticas
  const activeSuppliers = suppliers.filter((s) => s.status === "active").length
  const totalSpent = suppliers.reduce((sum, s) => sum + s.totalSpent, 0)
  const averageOrderValue = totalSpent / suppliers.reduce((sum, s) => sum + s.totalOrders, 0)

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proveedores Activos</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSuppliers}</div>
            <p className="text-xs text-muted-foreground">De {suppliers.length} totales</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gastado</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalSpent)}</div>
            <p className="text-xs text-muted-foreground">En compras totales</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Promedio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(averageOrderValue)}</div>
            <p className="text-xs text-muted-foreground">Por pedido</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}</div>
            <p className="text-xs text-muted-foreground">Realizados</p>
          </CardContent>
        </Card>
      </div>

      {/* Suppliers Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Gestión de Proveedores</CardTitle>
              <CardDescription>Administra la información de tus proveedores</CardDescription>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Proveedor
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Productos</TableHead>
                  <TableHead>Pedidos</TableHead>
                  <TableHead>Total Gastado</TableHead>
                  <TableHead>Último Pedido</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{supplier.name}</div>
                        <div className="text-sm text-muted-foreground">{supplier.address}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">{supplier.contact}</div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Mail className="h-3 w-3 mr-1" />
                          {supplier.email}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Phone className="h-3 w-3 mr-1" />
                          {supplier.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {supplier.products.slice(0, 2).map((product, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1">
                            {product}
                          </Badge>
                        ))}
                        {supplier.products.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{supplier.products.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{supplier.totalOrders}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatCurrency(supplier.totalSpent)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{formatDate(supplier.lastOrder)}</div>
                    </TableCell>
                    <TableCell>{getStatusBadge(supplier.status)}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menú</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
