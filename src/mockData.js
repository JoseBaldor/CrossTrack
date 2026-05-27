// Seeded data for CrossTrack Box Management System

export const initialCmsData = {
  hero: {
    title: "MÁS QUE UN BOX, UNA FAMILIA DE GUERREROS",
    subtitle: "Entrena al límite, supera tus metas y forja tu mejor versión con nuestro sistema de gamificación único.",
    ctaText: "Unirse Hoy",
    bgGradient: "linear-gradient(135deg, #111 0%, #222 100%)"
  },
  about: {
    title: "NUESTRA FILOSOFÍA",
    text: "En CrossTrack nos enfocamos en el alto rendimiento, la comunidad y la superación personal. Nuestro sistema de seguimiento e incentivos te permite ver tu progreso diario, ganar medallas de honor, subir de nivel de XP y competir saludablemente con otros atletas.",
    highlights: [
      { id: "h1", title: "Coach Certificados", desc: "Expertos listos para corregir tu postura y empujarte al máximo." },
      { id: "h2", title: "Sistema PRs & XP", desc: "Gamifica tu entrenamiento. Cada repetición y logro cuenta para subir de nivel." },
      { id: "h3", title: "Comunidad Unida", desc: "Aquí nadie entrena solo. Nos apoyamos de principio a fin en cada WOD." }
    ]
  },
  plans: [
    { id: "p1", name: "Daily Pass", price: 15, duration: "Día", features: ["Acceso a 1 Clase", "Acceso al WOD del día", "Uso de vestuarios"] },
    { id: "p2", name: "Estándar 3x", price: 65, duration: "Mes", features: ["3 clases por semana", "Historial de PRs en app", "Perfil de Gamificación básico", "Soporte comunitario"] },
    { id: "p3", name: "Elite Unlimited", price: 95, duration: "Mes", features: ["Acceso ilimitado a clases", "Acceso Open Box ilimitado", "Perfil de Atleta Avanzado (Niveles + PRs)", "Dashboard de estadísticas", "Descuentos en Tienda (10%)"], popular: true }
  ],
  schedule: [
    { time: "06:00 - 07:00", monWedFri: "CrossFit WOD", tueThu: "Weightlifting", sat: "Open Box" },
    { time: "08:00 - 09:00", monWedFri: "CrossFit WOD", tueThu: "Gymnastics", sat: "Team WOD" },
    { time: "18:00 - 19:00", monWedFri: "CrossFit WOD", tueThu: "Weightlifting", sat: "Cerrado" },
    { time: "20:00 - 21:00", monWedFri: "CrossFit WOD", tueThu: "Cardio Endurance", sat: "Cerrado" }
  ]
};

export const initialClients = [
  {
    id: "c-1",
    name: "Alejandro Silva",
    email: "alejandro.silva@email.com",
    avatar: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200",
    phone: "+52 555-019-2834",
    joinDate: "2025-01-10",
    level: 14,
    xp: 6420,
    membership: {
      planId: "p3",
      status: "paid", // paid, pending, overdue
      expiryDate: "2026-06-25",
      price: 95
    },
    prs: {
      deadlift: 180, // in kg
      cleanJerk: 110,
      snatch: 85,
      backSquat: 145
    },
    unlockedBadges: ["b-1", "b-2", "b-3"],
    attendanceCount: 142
  },
  {
    id: "c-2",
    name: "Mariana Ortega",
    email: "mariana.ort@email.com",
    avatar: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=200",
    phone: "+52 555-018-9922",
    joinDate: "2025-02-14",
    level: 11,
    xp: 4950,
    membership: {
      planId: "p3",
      status: "paid",
      expiryDate: "2026-06-14",
      price: 95
    },
    prs: {
      deadlift: 110,
      cleanJerk: 75,
      snatch: 55,
      backSquat: 95
    },
    unlockedBadges: ["b-1", "b-4"],
    attendanceCount: 96
  },
  {
    id: "c-3",
    name: "David Kross",
    email: "david.kross@email.com",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=200",
    phone: "+52 555-012-3456",
    joinDate: "2025-03-20",
    level: 8,
    xp: 3200,
    membership: {
      planId: "p2",
      status: "pending",
      expiryDate: "2026-05-20",
      price: 65
    },
    prs: {
      deadlift: 160,
      cleanJerk: 90,
      snatch: 70,
      backSquat: 120
    },
    unlockedBadges: ["b-1"],
    attendanceCount: 68
  },
  {
    id: "c-4",
    name: "Sofía Martínez",
    email: "sofia.mtz@email.com",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
    phone: "+52 555-015-8811",
    joinDate: "2025-04-05",
    level: 5,
    xp: 1850,
    membership: {
      planId: "p2",
      status: "overdue",
      expiryDate: "2026-05-05",
      price: 65
    },
    prs: {
      deadlift: 90,
      cleanJerk: 50,
      snatch: 40,
      backSquat: 70
    },
    unlockedBadges: ["b-1"],
    attendanceCount: 35
  },
  {
    id: "c-5",
    name: "Carlos Ruiz",
    email: "carlos.ruiz@email.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    phone: "+52 555-017-7755",
    joinDate: "2025-05-01",
    level: 2,
    xp: 450,
    membership: {
      planId: "p1",
      status: "paid",
      expiryDate: "2026-05-28",
      price: 15
    },
    prs: {
      deadlift: 100,
      cleanJerk: 60,
      snatch: 45,
      backSquat: 80
    },
    unlockedBadges: [],
    attendanceCount: 8
  }
];

export const badges = [
  { id: "b-1", name: "Iniciación de Acero", desc: "Completa tu primer WOD oficial", icon: "🏋️", tier: "bronze" },
  { id: "b-2", name: "Bestia de Carga", desc: "Levanta más de 150kg en Deadlift", icon: "🐗", tier: "gold" },
  { id: "b-3", name: "Asistencia Perfecta", desc: "Asiste a clases por 30 días consecutivos", icon: "🔥", tier: "silver" },
  { id: "b-4", name: "Monarca Olímpico", desc: "Supera los 70kg en Snatch/Arranque", icon: "👑", tier: "gold" },
  { id: "b-5", name: "Velocidad de Luz", desc: "Completa un WOD tipo Fran en menos de 5 minutos", icon: "⚡", tier: "silver" }
];

export const initialProducts = [
  { id: "pr-1", name: "Proteína Whey Premium 1kg", category: "Suplementos", price: 45.00, stock: 24, image: "🥛", desc: "Aislado de suero de alta pureza. Sabor vainilla y chocolate." },
  { id: "pr-2", name: "Creatina Monohidratada 300g", category: "Suplementos", price: 25.00, stock: 15, image: "🧪", desc: "Aumenta tu fuerza, explosividad y volumen muscular." },
  { id: "pr-3", name: "Calleras de Carbono Rx", category: "Equipamiento", price: 30.00, stock: 8, image: "🧤", desc: "Protección máxima de palmas para barra y anillas." },
  { id: "pr-4", name: "Shaker CrossTrack 600ml", category: "Accesorios", price: 12.00, stock: 50, image: "🥤", desc: "Mezclador hermético libre de BPA con resorte de acero." },
  { id: "pr-5", name: "Cuerda de Salto Speed Rope", category: "Equipamiento", price: 18.00, stock: 12, image: "📿", desc: "Baleros de alta velocidad para double-unders perfectos." },
  { id: "pr-6", name: "Playera Oficial CrossTrack", category: "Ropa", price: 22.00, stock: 30, image: "👕", desc: "Algodón peinado ultra transpirable y elástico." }
];

export const initialSales = [
  { id: "s-1", clientId: "c-1", date: "2026-05-20", items: [{ productId: "pr-1", quantity: 1, name: "Proteína Whey Premium 1kg", price: 45 }], total: 45 },
  { id: "s-2", clientId: "c-2", date: "2026-05-22", items: [{ productId: "pr-3", quantity: 1, name: "Calleras de Carbono Rx", price: 30 }, { productId: "pr-4", quantity: 1, name: "Shaker CrossTrack 600ml", price: 12 }], total: 42 },
  { id: "s-3", clientId: "c-3", date: "2026-05-24", items: [{ productId: "pr-2", quantity: 1, name: "Creatina Monohidratada 300g", price: 25 }], total: 25 }
];

export const initialPayments = [
  { id: "pm-1", clientId: "c-1", date: "2026-05-25", planName: "Elite Unlimited", amount: 95, status: "paid" },
  { id: "pm-2", clientId: "c-2", date: "2026-05-14", planName: "Elite Unlimited", amount: 95, status: "paid" },
  { id: "pm-3", clientId: "c-5", date: "2026-05-01", planName: "Daily Pass", amount: 15, status: "paid" }
];

export const initialWods = [
  {
    id: "w-1",
    date: "2026-05-26",
    name: "Fran Reborn",
    type: "Por Tiempo (For Time)",
    description: "21-15-9 repeticiones de:\n- Thrusters (43/30 kg)\n- Pull-ups (Dominadas)",
    results: [
      { clientId: "c-1", score: "03:42", rx: true, date: "2026-05-26" },
      { clientId: "c-2", score: "04:15", rx: true, date: "2026-05-26" },
      { clientId: "c-3", score: "05:21", rx: true, date: "2026-05-26" },
      { clientId: "c-5", score: "07:10", rx: false, date: "2026-05-26" }
    ]
  },
  {
    id: "w-2",
    date: "2026-05-25",
    name: "Murph Modificado",
    type: "Por Tiempo (For Time)",
    description: "1 Milla de Carrera, luego 5 rondas de:\n- 10 Pull-ups\n- 20 Push-ups\n- 30 Air Squats\nluego 1 Milla de Carrera (Sin chaleco)",
    results: [
      { clientId: "c-1", score: "28:30", rx: true, date: "2026-05-25" },
      { clientId: "c-2", score: "31:12", rx: true, date: "2026-05-25" },
      { clientId: "c-3", score: "34:55", rx: false, date: "2026-05-25" }
    ]
  }
];
