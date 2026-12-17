export const productionData = [
  { month: "Ene", kg: 45 },
  { month: "Feb", kg: 52 },
  { month: "Mar", kg: 68 },
  { month: "Abr", kg: 75 },
  { month: "May", kg: 88 },
  { month: "Jun", kg: 95 },
];

export const cropDistribution = [
  { name: "Tomates", value: 30, color: "#D9643F" },
  { name: "Lechugas", value: 25, color: "#2F8F5B" },
  { name: "Zanahorias", value: 20, color: "#E8A33D" },
  { name: "Pimientos", value: 15, color: "#C9AE2F" },
  { name: "Otros", value: 10, color: "#7C8B7F" },
];

export const growthData = [
  { day: "Día 1", altura: 5 },
  { day: "Día 7", altura: 12 },
  { day: "Día 14", altura: 22 },
  { day: "Día 21", altura: 35 },
  { day: "Día 28", altura: 48 },
];

export type DashboardAlert = {
  id: string;
  title: string;
  description: string;
  time: string;
  severity: "critico" | "alerta";
};

export const recentAlerts: DashboardAlert[] = [
  {
    id: "A1",
    title: "Posible plaga detectada en Lote #05",
    description: "Revisa las hojas del Mini Pepino: hay señales compatibles con pulgones.",
    time: "Hace 2 horas",
    severity: "critico",
  },
  {
    id: "A2",
    title: "El sistema de riego requiere mantenimiento",
    description: "La presión del ramal principal bajó del 70 %. Limpia el filtro de malla.",
    time: "Hace 1 día",
    severity: "alerta",
  },
];

export const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: 12,
  boxShadow: "0 12px 32px -16px hsl(160 30% 10% / 0.35)",
  fontSize: 12,
  padding: "8px 12px",
};

export const tooltipLabelStyle = {
  color: "hsl(var(--foreground))",
  fontWeight: 600,
  marginBottom: 2,
};

export const tooltipItemStyle = {
  color: "hsl(var(--muted-foreground))",
  fontSize: 12,
};
