"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, CreditCard, Receipt, Euro, TrendingUp } from "lucide-react"
import { InvoiceList } from "@/components/billing/invoice-list"
import { PaymentProcessing } from "@/components/billing/payment-processing"
import { InvoiceForm } from "@/components/billing/invoice-form"
import { PaymentHistory } from "@/components/billing/payment-history"

export default function BillingPage() {
  const [showInvoiceForm, setShowInvoiceForm] = useState(false)

  // Datos simulados de facturación
  const invoices = [
    {
      id: 1,
      number: "INV-2024-001",
      clientId: 1,
      clientName: "María González",
      date: "2024-01-15",
      dueDate: "2024-02-15",
      items: [
        { treatmentId: 1, treatmentName: "Masaje Relajante", quantity: 1, price: 75.0 },
        { treatmentId: 2, treatmentName: "Facial Hidratante", quantity: 1, price: 65.0 },
      ],
      subtotal: 140.0,
      tax: 29.4,
      total: 169.4,
      status: "paid",
      paymentMethod: "tarjeta",
      paymentDate: "2024-01-15",
    },
    {
      id: 2,
      number: "INV-2024-002",
      clientId: 2,
      clientName: "Carlos Ruiz",
      date: "2024-01-14",
      dueDate: "2024-02-14",
      items: [{ treatmentId: 3, treatmentName: "Manicure y Pedicure", quantity: 1, price: 45.0 }],
      subtotal: 45.0,
      tax: 9.45,
      total: 54.45,
      status: "pending",
      paymentMethod: null,
      paymentDate: null,
    },
  ]

  // Estadísticas
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0)
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const pendingInvoices = invoices.filter((inv) => inv.status === "pending").length
  const averageInvoice = totalRevenue / invoices.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Facturación y Pagos</h1>
          <p className="text-muted-foreground">Gestiona facturas, pagos y finanzas del spa</p>
        </div>
        <Button className="gap-2" onClick={() => setShowInvoiceForm(true)}>
          <Plus className="h-4 w-4" />
          Nueva Factura
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <Euro className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">€{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Facturas Pagadas</CardTitle>
            <Receipt className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{paidInvoices}</div>
            <p className="text-xs text-muted-foreground">De {invoices.length} totales</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <CreditCard className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingInvoices}</div>
            <p className="text-xs text-muted-foreground">Por cobrar</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">€{averageInvoice.toFixed(0)}</div>
            <p className="text-xs text-muted-foreground">Por factura</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices">Facturas</TabsTrigger>
          <TabsTrigger value="payments">Procesar Pagos</TabsTrigger>
          <TabsTrigger value="history">Historial</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-4">
          <InvoiceList invoices={invoices} onNewInvoice={() => setShowInvoiceForm(true)} />
        </TabsContent>

        <TabsContent value="payments" className="space-y-4">
          <PaymentProcessing invoices={invoices.filter((inv) => inv.status === "pending")} />
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <PaymentHistory invoices={invoices.filter((inv) => inv.status === "paid")} />
        </TabsContent>
      </Tabs>

      {/* Invoice Form Modal */}
      {showInvoiceForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="max-h-[90vh] overflow-y-auto">
            <InvoiceForm
              onSubmit={(data) => {
                console.log("Nueva factura:", data)
                setShowInvoiceForm(false)
              }}
              onCancel={() => setShowInvoiceForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
