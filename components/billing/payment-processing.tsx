"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CreditCard, Banknote, Smartphone, Building, CheckCircle } from "lucide-react"

interface PaymentProcessingProps {
  invoices: any[]
}

export function PaymentProcessing({ invoices }: PaymentProcessingProps) {
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [amount, setAmount] = useState("")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES")
  }

  const handleProcessPayment = () => {
    if (selectedInvoice && paymentMethod && amount) {
      console.log("Procesando pago:", {
        invoiceId: selectedInvoice.id,
        method: paymentMethod,
        amount: Number.parseFloat(amount),
      })
      // Reset form
      setSelectedInvoice(null)
      setPaymentMethod("")
      setAmount("")
    }
  }

  const paymentMethods = [
    { value: "efectivo", label: "Efectivo", icon: Banknote },
    { value: "tarjeta", label: "Tarjeta de Crédito/Débito", icon: CreditCard },
    { value: "transferencia", label: "Transferencia Bancaria", icon: Building },
    { value: "qr", label: "QR/Bizum", icon: Smartphone },
  ]

  return (
    <div className="space-y-6">
      {/* Pending Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Facturas Pendientes de Pago</CardTitle>
          <CardDescription>Selecciona una factura para procesar el pago</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {invoices.map((invoice) => (
              <Card
                key={invoice.id}
                className={`cursor-pointer transition-colors ${
                  selectedInvoice?.id === invoice.id ? "ring-2 ring-primary" : "hover:bg-muted/50"
                }`}
                onClick={() => setSelectedInvoice(invoice)}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{invoice.number}</span>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Pendiente
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">{invoice.clientName}</div>
                    <div className="text-sm text-muted-foreground">Vence: {formatDate(invoice.dueDate)}</div>
                    <div className="text-lg font-bold text-primary">{formatCurrency(invoice.total)}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Processing Form */}
      {selectedInvoice && (
        <Card>
          <CardHeader>
            <CardTitle>Procesar Pago</CardTitle>
            <CardDescription>
              Procesando pago para la factura {selectedInvoice.number} - {selectedInvoice.clientName}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Invoice Details */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Factura:</span>
                  <div className="font-medium">{selectedInvoice.number}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Cliente:</span>
                  <div className="font-medium">{selectedInvoice.clientName}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Total:</span>
                  <div className="font-medium text-lg">{formatCurrency(selectedInvoice.total)}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Vencimiento:</span>
                  <div className="font-medium">{formatDate(selectedInvoice.dueDate)}</div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <Label>Método de Pago</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {paymentMethods.map((method) => (
                  <Card
                    key={method.value}
                    className={`cursor-pointer transition-colors ${
                      paymentMethod === method.value ? "ring-2 ring-primary bg-primary/5" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setPaymentMethod(method.value)}
                  >
                    <CardContent className="p-4 text-center">
                      <method.icon className="h-6 w-6 mx-auto mb-2" />
                      <div className="text-sm font-medium">{method.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Amount Input */}
            <div className="space-y-2">
              <Label htmlFor="amount">Monto Recibido (€)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={selectedInvoice.total.toString()}
                step="0.01"
                min="0"
              />
            </div>

            {/* Process Payment Button */}
            <Button
              onClick={handleProcessPayment}
              disabled={!paymentMethod || !amount}
              className="w-full gap-2"
              size="lg"
            >
              <CheckCircle className="h-4 w-4" />
              Procesar Pago de {amount ? formatCurrency(Number.parseFloat(amount)) : "€0.00"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
