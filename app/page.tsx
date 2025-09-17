import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, DollarSign, TrendingUp, Clock, CheckCircle, AlertCircle, Plus } from "lucide-react"

// Datos simulados
const stats = [
  {
    title: "Clientes Activos",
    value: "1,234",
    change: "+12%",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Citas Hoy",
    value: "23",
    change: "+5%",
    icon: Calendar,
    color: "text-green-600",
  },
  {
    title: "Ingresos del Mes",
    value: "$45,231",
    change: "+18%",
    icon: DollarSign,
    color: "text-primary",
  },
  {
    title: "Tasa de Ocupación",
    value: "87%",
    change: "+3%",
    icon: TrendingUp,
    color: "text-purple-600",
  },
]

const todayAppointments = [
  {
    id: 1,
    client: "María González",
    treatment: "Masaje Relajante",
    time: "09:00",
    therapist: "Ana López",
    status: "confirmed",
  },
  {
    id: 2,
    client: "Carlos Ruiz",
    treatment: "Facial Hidratante",
    time: "10:30",
    therapist: "Sofia Martín",
    status: "pending",
  },
  {
    id: 3,
    client: "Laura Pérez",
    treatment: "Manicure y Pedicure",
    time: "12:00",
    therapist: "Carmen Silva",
    status: "confirmed",
  },
  {
    id: 4,
    client: "Roberto Díaz",
    treatment: "Masaje Deportivo",
    time: "14:00",
    therapist: "Ana López",
    status: "completed",
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "confirmed":
      return (
        <Badge variant="default" className="bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Confirmada
        </Badge>
      )
    case "pending":
      return (
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 mr-1" />
          Pendiente
        </Badge>
      )
    case "completed":
      return (
        <Badge variant="outline" className="bg-blue-100 text-blue-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Completada
        </Badge>
      )
    default:
      return (
        <Badge variant="destructive">
          <AlertCircle className="w-3 h-3 mr-1" />
          Cancelada
        </Badge>
      )
  }
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido al sistema de gestión de Serenity Spa</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Cita
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> desde el mes pasado
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Today's Appointments */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Citas de Hoy
            </CardTitle>
            <CardDescription>{todayAppointments.length} citas programadas para hoy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="space-y-1">
                    <p className="font-medium">{appointment.client}</p>
                    <p className="text-sm text-muted-foreground">{appointment.treatment}</p>
                    <p className="text-xs text-muted-foreground">Terapeuta: {appointment.therapist}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <p className="font-mono text-sm">{appointment.time}</p>
                    {getStatusBadge(appointment.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>Accesos directos a las funciones más utilizadas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <Plus className="h-4 w-4" />
              Registrar Nuevo Cliente
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <Calendar className="h-4 w-4" />
              Agendar Cita
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <DollarSign className="h-4 w-4" />
              Procesar Pago
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <Users className="h-4 w-4" />
              Ver Todos los Clientes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
