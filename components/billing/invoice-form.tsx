"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Trash2 } from "lucide-react"
import mockData from "@/lib/mock-data.json"

interface InvoiceFormProps {
  invoice?: any
  onSubmit: (data: any) => void
  onCancel: () => void
}

export function InvoiceForm({ invoice, onSubmit, onCancel }: InvoiceFormProps) {
  const [formData, setFormData] = useState({
    clientId: invoice?.clientId || "",
    date: invoice?.date || new Date().toISOString().split("T")[0],
    dueDate: invoice?.dueDate || "",
    items: invoice?.items || [],
    notes: invoice?.notes || "",
  })

  const [newItem, setNewItem] = useState({
    treatmentId: "",
    quantity: 1,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Calculate totals
    const subtotal = formData.items.reduce((sum: number, item: any) => {
      const treatment = mockData.treatments.find((t) => t.id === item.treatmentId)
      return sum + (treatment?.price || 0) * item.quantity
    }, 0)

    const tax = subtotal * 0.21 // 21% IVA
    const total = subtotal + tax

    onSubmit({
      ...formData,
      subtotal,
      tax,
      total,
      status: "pending",
    })
  }

  const addItem = () => {
    if (newItem.treatmentId) {
      const treatment = mockData.treatments.find((t) => t.id === Number.parseInt(newItem.treatmentId))
      if (treatment) {
        setFormData({
          ...formData,
          items: [
            ...formData.items,
            {
              treatmentId: treatment.id,
              treatmentName: treatment.name,
              quantity: newItem.quantity,
              price: treatment.price,
            },
          ],
        })
        setNewItem({ treatmentId: "", quantity: 1 })
      }
    }
  }

  const removeItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_: any, i: number) => i !== index),
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  // Calculate totals
  const subtotal = formData.items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.21
  const total = subtotal + tax

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{invoice ? "Editar Factura" : "Nueva Factura"}</CardTitle>
        <CardDescription>
          {invoice ? "Actualiza la información de la factura" : "Crea una nueva factura para el cliente"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Cliente y Fechas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client">Cliente *</Label>
              <Select
                value={formData.clientId}
                onValueChange={(value) => setFormData({ ...formData, clientId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar cliente" />
                </SelectTrigger>
                <SelectContent>
                  {mockData.clients.map((client) => (
                    <SelectItem key={client.id} value={client.id.toString()}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Fecha de Factura *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Fecha de Vencimiento *</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Agregar Items */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Servicios/Tratamientos</h3>
            <div className="flex gap-2">
              <Select
                value={newItem.treatmentId}
                onValueChange={(value) => setNewItem({ ...newItem, treatmentId: value })}
              >
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Seleccionar tratamiento" />
                </SelectTrigger>
                <SelectContent>
                  {mockData.treatments.map((treatment) => (
                    <SelectItem key={treatment.id} value={treatment.id.toString()}>
                      {treatment.name} - {formatCurrency(treatment.price)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: Number.parseInt(e.target.value) })}
                placeholder="Cant."
                min="1"
                className="w-20"
              />
              <Button type="button" onClick={addItem} disabled={!newItem.treatmentId}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Items Table */}
          {formData.items.length > 0 && (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tratamiento</TableHead>
                    <TableHead>Cantidad</TableHead>
                    <TableHead>Precio Unit.</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {formData.items.map((item: any, index: number) => (
                    <TableRow key={index}>
                      <TableCell>{item.treatmentName}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{formatCurrency(item.price)}</TableCell>
                      <TableCell>{formatCurrency(item.price * item.quantity)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Totals */}
          {formData.items.length > 0 && (
            <div className="flex justify-end">
              <div className="w-64 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>IVA (21%):</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Botones */}
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={formData.items.length === 0}>
              {invoice ? "Actualizar Factura" : "Crear Factura"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
