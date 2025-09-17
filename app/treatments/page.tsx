"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Scissors, Package, Users } from "lucide-react"
import { TreatmentList } from "@/components/treatments/treatment-list"
import { TreatmentForm } from "@/components/treatments/treatment-form"
import { ServicePackages } from "@/components/treatments/service-packages"
import { TherapistManagement } from "@/components/treatments/therapist-management"
import mockData from "@/lib/mock-data.json"

export default function TreatmentsPage() {
  const [showForm, setShowForm] = useState(false)
  const [treatments] = useState(mockData.treatments)
  const [therapists] = useState(mockData.therapists)

  // Estadísticas
  const totalTreatments = treatments.length
  const averagePrice = treatments.reduce((sum, t) => sum + t.price, 0) / treatments.length
  const totalTherapists = therapists.length
  const categories = [...new Set(treatments.map((t) => t.category))].length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Gestión de Tratamientos</h1>
          <p className="text-muted-foreground">Administra tratamientos, servicios y terapeutas</p>
        </div>
        <Button className="gap-2" onClick={() => setShowForm(true)}>
          <Plus className="h-4 w-4" />
          Nuevo Tratamiento
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tratamientos</CardTitle>
            <Scissors className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTreatments}</div>
            <p className="text-xs text-muted-foreground">Servicios disponibles</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Precio Promedio</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€{averagePrice.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">Por tratamiento</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Terapeutas</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTherapists}</div>
            <p className="text-xs text-muted-foreground">Profesionales activos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categorías</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories}</div>
            <p className="text-xs text-muted-foreground">Tipos de servicios</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="treatments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="treatments">Tratamientos</TabsTrigger>
          <TabsTrigger value="packages">Paquetes</TabsTrigger>
          <TabsTrigger value="therapists">Terapeutas</TabsTrigger>
        </TabsList>

        <TabsContent value="treatments" className="space-y-4">
          <TreatmentList treatments={treatments} onNewTreatment={() => setShowForm(true)} />
        </TabsContent>

        <TabsContent value="packages" className="space-y-4">
          <ServicePackages treatments={treatments} />
        </TabsContent>

        <TabsContent value="therapists" className="space-y-4">
          <TherapistManagement therapists={therapists} />
        </TabsContent>
      </Tabs>

      {/* Treatment Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-h-[90vh] overflow-y-auto">
            <TreatmentForm
              onSubmit={(data) => {
                console.log("Nuevo tratamiento:", data)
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
