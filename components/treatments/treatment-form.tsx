"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import mockData from "@/lib/mock-data.json"

interface TreatmentFormProps {
  treatment?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export function TreatmentForm({ treatment, onSubmit, onCancel }: TreatmentFormProps) {
  const [formData, setFormData] = useState({
    name: treatment?.name || "",
    description: treatment?.description || "",
    category: treatment?.category || "",
    duration: treatment?.duration || "",
    price: treatment?.price || "",
    therapists: treatment?.therapists || [],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      duration: Number.parseInt(formData.duration),
      price: Number.parseFloat(formData.price),
    })
  }

  const categories = ["Masajes", "Faciales", "Estética", "Relajación", "Terapias", "Corporales"]

  const handleTherapistChange = (therapistName: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        therapists: [...formData.therapists, therapistName],
      })
    } else {
      setFormData({
        ...formData,
        therapists: formData.therapists.filter((t: string) => t !== therapistName),
      })
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{treatment ? "Editar Tratamiento" : "Nuevo Tratamiento"}</CardTitle>
        <CardDescription>
          {treatment
            ? "Actualiza la información del tratamiento"
            : "Registra un nuevo tratamiento o servicio en el spa"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información Básica */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Información Básica</h3>
            <div className="space-y-2">
              <Label htmlFor="name">Nombre del Tratamiento *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ej: Masaje Relajante Completo"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Descripción *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe los beneficios y características del tratamiento..."
                rows={3}
                required
              />
            </div>
          </div>

          {/* Categoría y Detalles */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Detalles del Servicio</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Categoría *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duración (minutos) *</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="60"
                  min="15"
                  max="240"
                  step="15"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Precio (€) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="75.00"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>
          </div>

          {/* Terapeutas Disponibles */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Terapeutas Disponibles</h3>
            <p className="text-sm text-muted-foreground">
              Selecciona los terapeutas que pueden realizar este tratamiento
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockData.therapists.map((therapist) => (
                <div key={therapist.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`therapist-${therapist.id}`}
                    checked={formData.therapists.includes(therapist.name)}
                    onCheckedChange={(checked) => handleTherapistChange(therapist.name, checked as boolean)}
                  />
                  <Label htmlFor={`therapist-${therapist.id}`} className="text-sm">
                    <div>
                      <div className="font-medium">{therapist.name}</div>
                      <div className="text-muted-foreground">{therapist.specialties.join(", ")}</div>
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit">{treatment ? "Actualizar Tratamiento" : "Crear Tratamiento"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
