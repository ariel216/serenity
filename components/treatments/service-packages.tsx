"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Package, Clock, Euro, Edit, Trash2 } from "lucide-react"

interface ServicePackagesProps {
  treatments: any[]
}

export function ServicePackages({ treatments }: ServicePackagesProps) {
  // Datos simulados de paquetes
  const [packages] = useState([
    {
      id: 1,
      name: "Paquete Relajación Total",
      description: "Combina masaje relajante y facial hidratante para una experiencia completa de bienestar",
      treatments: [1, 2], // IDs de tratamientos
      originalPrice: 140,
      packagePrice: 120,
      discount: 20,
      duration: 105,
      popular: true,
    },
    {
      id: 2,
      name: "Día de Spa Completo",
      description: "Experiencia completa que incluye masaje, facial y manicure/pedicure",
      treatments: [1, 2, 3],
      originalPrice: 185,
      packagePrice: 150,
      discount: 35,
      duration: 195,
      popular: false,
    },
    {
      id: 3,
      name: "Paquete Belleza Express",
      description: "Facial hidratante y manicure/pedicure para un cuidado rápido y efectivo",
      treatments: [2, 3],
      originalPrice: 110,
      packagePrice: 95,
      discount: 15,
      duration: 135,
      popular: false,
    },
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const getTreatmentName = (treatmentId: number) => {
    const treatment = treatments.find((t) => t.id === treatmentId)
    return treatment?.name || "Tratamiento no encontrado"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Paquetes de Servicios</h2>
          <p className="text-muted-foreground">Combina tratamientos para ofrecer experiencias completas</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Paquete
        </Button>
      </div>

      {/* Packages Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <Card key={pkg.id} className="relative">
            {pkg.popular && (
              <Badge className="absolute -top-2 -right-2 bg-primary text-primary-foreground">Popular</Badge>
            )}
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <CardDescription className="text-sm">{pkg.description}</CardDescription>
                </div>
                <Package className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Tratamientos incluidos */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Tratamientos incluidos:</h4>
                <div className="space-y-1">
                  {pkg.treatments.map((treatmentId) => (
                    <div key={treatmentId} className="text-sm text-muted-foreground">
                      • {getTreatmentName(treatmentId)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Detalles del paquete */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  {pkg.duration} min
                </div>
                <div className="text-green-600 font-medium">Ahorra {formatCurrency(pkg.discount)}</div>
              </div>

              {/* Precios */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground line-through">
                    {formatCurrency(pkg.originalPrice)}
                  </span>
                  <span className="text-lg font-bold text-primary">{formatCurrency(pkg.packagePrice)}</span>
                </div>
              </div>

              {/* Acciones */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Edit className="h-3 w-3 mr-1" />
                  Editar
                </Button>
                <Button variant="outline" size="sm" className="text-destructive hover:text-destructive bg-transparent">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paquetes Activos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{packages.length}</div>
            <p className="text-xs text-muted-foreground">Combinaciones disponibles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Descuento Promedio</CardTitle>
            <Euro className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(packages.reduce((sum, pkg) => sum + pkg.discount, 0) / packages.length)}
            </div>
            <p className="text-xs text-muted-foreground">Por paquete</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Duración Promedio</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(packages.reduce((sum, pkg) => sum + pkg.duration, 0) / packages.length)} min
            </div>
            <p className="text-xs text-muted-foreground">Tiempo total</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
