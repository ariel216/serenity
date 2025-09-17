"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, Package, Download } from "lucide-react"

// Mock data for reports
const monthlyRevenue = [
  { month: "Ene", revenue: 15000, appointments: 120 },
  { month: "Feb", revenue: 18000, appointments: 145 },
  { month: "Mar", revenue: 22000, appointments: 180 },
  { month: "Abr", revenue: 19000, appointments: 155 },
  { month: "May", revenue: 25000, appointments: 200 },
  { month: "Jun", revenue: 28000, appointments: 220 },
]

const treatmentPopularity = [
  { name: "Masaje Relajante", value: 35, color: "#ec4899" },
  { name: "Facial Hidratante", value: 25, color: "#f472b6" },
  { name: "Manicura", value: 20, color: "#fbbf24" },
  { name: "Pedicura", value: 15, color: "#a78bfa" },
  { name: "Otros", value: 5, color: "#6b7280" },
]

const clientStats = [
  { category: "Nuevos Clientes", count: 45, change: "+12%", trend: "up" },
  { category: "Clientes Recurrentes", count: 180, change: "+8%", trend: "up" },
  { category: "Clientes VIP", count: 25, change: "+15%", trend: "up" },
  { category: "Clientes Inactivos", count: 30, change: "-5%", trend: "down" },
]

const topTreatments = [
  { name: "Masaje Relajante", bookings: 85, revenue: 8500 },
  { name: "Facial Anti-edad", bookings: 65, revenue: 9750 },
  { name: "Manicura Francesa", bookings: 120, revenue: 3600 },
  { name: "Pedicura Spa", bookings: 95, revenue: 4275 },
  { name: "Tratamiento Corporal", bookings: 40, revenue: 6000 },
]

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reportes y Análisis</h1>
          <p className="text-gray-600">Análisis detallado del rendimiento del spa</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Esta Semana</SelectItem>
              <SelectItem value="month">Este Mes</SelectItem>
              <SelectItem value="quarter">Este Trimestre</SelectItem>
              <SelectItem value="year">Este Año</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">€28,450</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +12% desde el mes pasado
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Citas Totales</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">220</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +8% desde el mes pasado
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clientes Activos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">280</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +15% desde el mes pasado
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Ocupación</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +3% desde el mes pasado
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="financial" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="financial">Financiero</TabsTrigger>
          <TabsTrigger value="clients">Clientes</TabsTrigger>
          <TabsTrigger value="treatments">Tratamientos</TabsTrigger>
          <TabsTrigger value="performance">Rendimiento</TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Ingresos Mensuales</CardTitle>
                <CardDescription>Evolución de ingresos en los últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`€${value}`, "Ingresos"]} />
                    <Bar dataKey="revenue" fill="#ec4899" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Citas por Mes</CardTitle>
                <CardDescription>Número de citas programadas mensualmente</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="appointments" stroke="#f472b6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tratamientos Más Rentables</CardTitle>
              <CardDescription>Análisis de rentabilidad por tratamiento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topTreatments.map((treatment, index) => (
                  <div key={treatment.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-sm font-medium text-rose-600">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{treatment.name}</p>
                        <p className="text-sm text-gray-600">{treatment.bookings} reservas</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">€{treatment.revenue}</p>
                      <p className="text-sm text-gray-600">
                        €{(treatment.revenue / treatment.bookings).toFixed(0)} promedio
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Estadísticas de Clientes</CardTitle>
                <CardDescription>Análisis de la base de clientes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {clientStats.map((stat) => (
                    <div key={stat.category} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{stat.category}</p>
                        <p className="text-2xl font-bold">{stat.count}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {stat.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        )}
                        <span
                          className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}
                        >
                          {stat.change}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Distribución por Edad</CardTitle>
                <CardDescription>Segmentación de clientes por grupos de edad</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">18-25 años</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-3/12 h-full bg-rose-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">25%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">26-35 años</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-9/12 h-full bg-rose-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">45%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">36-50 años</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-5/12 h-full bg-rose-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">20%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">50+ años</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-2/12 h-full bg-rose-500 rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="treatments" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Popularidad de Tratamientos</CardTitle>
                <CardDescription>Distribución de reservas por tipo de tratamiento</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={treatmentPopularity}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {treatmentPopularity.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Horarios Más Solicitados</CardTitle>
                <CardDescription>Análisis de demanda por franjas horarias</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "09:00 - 11:00", bookings: 45, percentage: 85 },
                    { time: "11:00 - 13:00", bookings: 38, percentage: 72 },
                    { time: "15:00 - 17:00", bookings: 42, percentage: 80 },
                    { time: "17:00 - 19:00", bookings: 35, percentage: 66 },
                    { time: "19:00 - 21:00", bookings: 25, percentage: 47 },
                  ].map((slot) => (
                    <div key={slot.time} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{slot.time}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-200 rounded-full">
                          <div
                            className="h-full bg-rose-500 rounded-full"
                            style={{ width: `${slot.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 w-12">{slot.bookings} citas</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Terapeutas Top</CardTitle>
                <CardDescription>Rendimiento por terapeuta</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Ana García", appointments: 85, rating: 4.9 },
                    { name: "María López", appointments: 78, rating: 4.8 },
                    { name: "Carmen Ruiz", appointments: 72, rating: 4.7 },
                    { name: "Laura Martín", appointments: 65, rating: 4.6 },
                  ].map((therapist, index) => (
                    <div key={therapist.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-sm font-medium text-rose-600">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{therapist.name}</p>
                          <p className="text-sm text-gray-600">{therapist.appointments} citas</p>
                        </div>
                      </div>
                      <Badge variant="secondary">★ {therapist.rating}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Satisfacción del Cliente</CardTitle>
                <CardDescription>Puntuaciones promedio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: "Calidad del Servicio", score: 4.8 },
                    { category: "Atención al Cliente", score: 4.7 },
                    { category: "Instalaciones", score: 4.6 },
                    { category: "Relación Calidad-Precio", score: 4.5 },
                  ].map((item) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{item.category}</span>
                        <span className="text-sm font-bold">★ {item.score}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div
                          className="h-full bg-rose-500 rounded-full"
                          style={{ width: `${(item.score / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Métricas Operativas</CardTitle>
                <CardDescription>Indicadores clave de rendimiento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="text-sm font-medium">Tiempo Promedio por Cita</span>
                    <span className="font-bold">75 min</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="text-sm font-medium">Tasa de No-Show</span>
                    <span className="font-bold text-red-600">5%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="text-sm font-medium">Tasa de Repetición</span>
                    <span className="font-bold text-green-600">78%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded-lg">
                    <span className="text-sm font-medium">Ingresos por Cliente</span>
                    <span className="font-bold">€125</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
