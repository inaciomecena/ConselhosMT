"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Badge,
  Alert,
  AlertDescription,
  AlertTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Progress,
  Skeleton,
  Avatar,
  AvatarFallback,
  Breadcrumb,
  Separator,
  Checkbox,
  Textarea,
} from "@conselhos/ui";
import {
  Check,
  Circle,
  AlertCircle,
  AlertTriangle,
  Info,
  FileText,
  Eye,
  Home,
  Users,
  Settings,
  Building,
  LayoutDashboard,
  Calendar,
  User,
  Filter,
} from "lucide-react";
import { DataTable, createDataTableColumnHelpers } from "@conselhos/ui";
import { CalendarComponent, CalendarListView, type CalendarEvent } from "@conselhos/ui";
import { FileTypeIcon, FileList, FileUpload, UploadProgress } from "@conselhos/ui";
import {
  NavigationMenuComponent,
  CouncilSwitcher,
  UserMenu,
  Sidebar,
  MobileNavigation,
  PageHeader,
  SectionHeader,
} from "@conselhos/ui";
import {
  FilterBar,
  SearchInput,
  Pagination,
  DatePicker,
  DateRangePicker,
  EmptyState,
  ErrorState,
  LoadingState,
  StatusBadge,
  ConfirmDialog,
  Toast,
  Timeline,
  DescriptionList,
} from "@conselhos/ui";
import {
  FormLayout,
  FormErrorSummary,
  FormSuccessMessage,
  type FormSectionConfig,
} from "@conselhos/ui";
import { z } from "zod";

const demoUsers = [
  {
    id: "1",
    name: "João Silva",
    email: "joao@exemplo.gov.br",
    role: "Conselheiro",
    status: "Ativo",
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "maria@exemplo.gov.br",
    role: "Secretária",
    status: "Ativo",
  },
  {
    id: "3",
    name: "Pedro Oliveira",
    email: "pedro@exemplo.gov.br",
    role: "Conselheiro",
    status: "Pendente",
  },
  { id: "4", name: "Ana Costa", email: "ana@exemplo.gov.br", role: "Suplente", status: "Ativo" },
  {
    id: "5",
    name: "Carlos Lima",
    email: "carlos@exemplo.gov.br",
    role: "Conselheiro",
    status: "Inativo",
  },
  {
    id: "6",
    name: "Fernanda Alves",
    email: "fernanda@exemplo.gov.br",
    role: "Presidente",
    status: "Ativo",
  },
  {
    id: "7",
    name: "Roberto Souza",
    email: "roberto@exemplo.gov.br",
    role: "Conselheiro",
    status: "Ativo",
  },
  {
    id: "8",
    name: "Luciana Pereira",
    email: "luciana@exemplo.gov.br",
    role: "Vice-presidente",
    status: "Ativo",
  },
];

const demoEvents = [
  {
    id: "1",
    title: "Reunião Ordinária CEDRS",
    start: "2026-01-15T09:00:00",
    end: "2026-01-15T12:00:00",
    category: "meeting",
    location: "Auditório Principal",
    description: "Pauta: aprovação de contas, novos convênios",
    organizer: "Maria Santos",
    attendees: ["João Silva", "Pedro Oliveira"],
    url: "#",
    extendedProps: {},
    allDay: false,
  },
  {
    id: "2",
    title: "Prazo entrega relatório",
    start: "2026-01-20T23:59:00",
    end: "2026-01-20T23:59:00",
    category: "deadline",
    allDay: true,
    description: "Entrega do relatório de gestão 2025",
    organizer: "",
    attendees: [],
    url: "",
    extendedProps: {},
    location: "",
  },
  {
    id: "3",
    title: "Feriado Municipal",
    start: "2026-01-25",
    end: "2026-01-25",
    category: "holiday",
    allDay: true,
    organizer: "",
    attendees: [],
    url: "",
    extendedProps: {},
    location: "",
    description: "",
  },
  {
    id: "4",
    title: "Reunião Extraordinária",
    start: "2026-02-05T14:00:00",
    end: "2026-02-05T17:00:00",
    category: "meeting",
    location: "Sala de Videoconferência",
    description: "Análise de proposta de resolução",
    organizer: "Carlos Lima",
    attendees: ["Ana Costa"],
    url: "#",
    extendedProps: {},
    allDay: false,
  },
  {
    id: "5",
    title: "Workshop LGPD",
    start: "2026-02-10T08:00:00",
    end: "2026-02-10T18:00:00",
    category: "other",
    location: "Auditório",
    description: "Capacitação sobre proteção de dados",
    organizer: "Equipe TI",
    attendees: [],
    url: "#",
    extendedProps: {},
    allDay: false,
  },
];

const demoFiles = [
  {
    id: "1",
    name: "Relatório_Gestao_2025.pdf",
    size: 2048576,
    type: "application/pdf",
    category: "Relatório",
    uploadedAt: "2026-01-10T10:30:00",
    uploadedBy: "Maria Santos",
    status: "completed" as const,
    url: "#",
    error: undefined,
  },
  {
    id: "2",
    name: "Ata_Reuniao_001.docx",
    size: 512000,
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    category: "Ata",
    uploadedAt: "2026-01-12T14:20:00",
    uploadedBy: "João Silva",
    status: "completed" as const,
    url: "#",
    error: undefined,
  },
  {
    id: "3",
    name: "Planilha_Orçamentaria.xlsx",
    size: 1024000,
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    category: "Planilha",
    uploadedAt: "2026-01-14T09:15:00",
    uploadedBy: "Pedro Oliveira",
    status: "completed" as const,
    url: "#",
    error: undefined,
  },
  {
    id: "4",
    name: "Apresentacao_CEDRS.pptx",
    size: 3072000,
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    category: "Apresentação",
    uploadedAt: "2026-01-15T11:00:00",
    uploadedBy: "Ana Costa",
    status: "completed" as const,
    url: "#",
    error: undefined,
  },
  {
    id: "5",
    name: "Imagem_Evento.jpg",
    size: 819200,
    type: "image/jpeg",
    category: "Imagem",
    uploadedAt: "2026-01-16T16:45:00",
    uploadedBy: "Carlos Lima",
    status: "completed" as const,
    url: "#",
    error: undefined,
  },
];

const navItems = [
  { label: "Início", href: "/", icon: <Home className="h-5 w-5" /> },
  { label: "Conselhos", href: "/conselhos", icon: <Building className="h-5 w-5" /> },
  { label: "Reuniões", href: "/reunioes", icon: <Calendar className="h-5 w-5" /> },
  { label: "Documentos", href: "/documentos", icon: <FileText className="h-5 w-5" /> },
  { label: "Membros", href: "/membros", icon: <Users className="h-5 w-5" /> },
  { label: "Configurações", href: "/config", icon: <Settings className="h-5 w-5" /> },
];

const councils = [
  {
    id: "cedrs",
    name: "CEDRS — Conselho Estadual de Saúde",
    slug: "cedrs",
    type: "estadual" as const,
    abbreviation: "CEDRS",
  },
  {
    id: "cea",
    name: "CEA — Conselho Estadual de Educação",
    slug: "cea",
    type: "estadual" as const,
    abbreviation: "CEA",
  },
  {
    id: "cesec",
    name: "CESEC — Conselho Estadual de Segurança",
    slug: "cesec",
    type: "estadual" as const,
    abbreviation: "CESEC",
  },
  {
    id: "cms-cuiaba",
    name: "Conselho Municipal de Saúde - Cuiabá",
    slug: "cms-cuiaba",
    type: "municipal" as const,
  },
  {
    id: "cme-vg",
    name: "Conselho Municipal de Educação - Várzea Grande",
    slug: "cme-vg",
    type: "municipal" as const,
  },
];

const user = { name: "João Silva", email: "joao@exemplo.gov.br", role: "Administrador" };

const demoTimeline = [
  {
    id: "1",
    title: "Reunião Ordinária",
    description: "Aprovação do relatório de gestão 2025",
    date: new Date("2026-01-15"),
    variant: "success" as const,
  },
  {
    id: "2",
    title: "Publicação de Edital",
    description: "Edital de convocação para eleição de conselheiros",
    date: new Date("2026-02-01"),
    variant: "info" as const,
  },
  {
    id: "3",
    title: "Prazo de Inscrição",
    description: "Período de inscrição para novos membros",
    date: new Date("2026-02-15"),
    variant: "warning" as const,
  },
  {
    id: "4",
    title: "Posse dos Novos Conselheiros",
    description: "Cerimônia de posse dos eleitos",
    date: new Date("2026-03-01"),
    variant: "success" as const,
  },
];

export default function DesignSystemPage() {
  const [progressValue, setProgressValue] = React.useState(33);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [toastVisible, setToastVisible] = React.useState(false);
  const [_selectedEvent, setSelectedEvent] = React.useState<CalendarEvent | null>(null);
  const [dateValue, setDateValue] = React.useState<Date | undefined>(undefined);
  const [dateRange, setDateRange] = React.useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({ from: undefined, to: undefined });
  const [filterValues, setFilterValues] = React.useState({
    search: "",
    status: "",
    category: "",
    date: "",
  });
  const [paginationPage, setPaginationPage] = React.useState(1);

  const columnHelpers = createDataTableColumnHelpers<(typeof demoUsers)[0]>();

  const columns = [
    columnHelpers.text("name", "Nome", {
      cell: (v, _row) => <span className="font-medium">{v}</span>,
    }),
    columnHelpers.text("email", "Email"),
    columnHelpers.text("role", "Função"),
    columnHelpers.badge("status", "Status", {
      Ativo: "success",
      Pendente: "warning",
      Inativo: "destructive",
    }),
    columnHelpers.actions("Ações", [
      {
        label: "Ver",
        onClick: (_row) => alert(`Ver ${_row.name}`),
        icon: <Eye className="h-4 w-4" />,
      },
      {
        label: "Editar",
        onClick: (_row) => alert(`Editar ${_row.name}`),
        icon: <FileText className="h-4 w-4" />,
      },
    ]),
  ];

  const formSchema = z.object({
    nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
    email: z.string().email("Email inválido"),
    telefone: z.string().optional(),
    tipo: z.enum(["conselheiro", "secretario", "presidente", "suplente"]),
    ativo: z.boolean().optional(),
    observacoes: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  const formSections: FormSectionConfig<FormValues>[] = [
    {
      title: "Dados Pessoais",
      description: "Informações básicas do conselheiro",
      fields: [
        {
          name: "nome",
          label: "Nome completo",
          type: "text" as const,
          placeholder: "João da Silva",
          required: true,
        },
        {
          name: "email",
          label: "Email institucional",
          type: "email" as const,
          placeholder: "joao@exemplo.gov.br",
          required: true,
        },
        {
          name: "telefone",
          label: "Telefone",
          type: "tel" as const,
          placeholder: "(65) 99999-9999",
        },
      ],
      columns: 2,
    },
    {
      title: "Função no Conselho",
      description: "Defina a função e status",
      fields: [
        {
          name: "tipo",
          label: "Tipo",
          type: "select" as const,
          required: true,
          options: [
            { value: "conselheiro", label: "Conselheiro" },
            { value: "secretario", label: "Secretário(a)" },
            { value: "presidente", label: "Presidente" },
            { value: "suplente", label: "Suplente" },
          ],
        },
        { name: "ativo", label: "Ativo", type: "checkbox" as const },
        {
          name: "observacoes",
          label: "Observações",
          type: "textarea" as const,
          placeholder: "Observações adicionais...",
        },
      ],
      columns: 2,
    },
  ];

  const handleFileRemove = (file: { id: string }) => console.log("Remove:", file.id);
  const handleFileRetry = (file: { id: string }) => console.log("Retry:", file.id);
  const handleFileUpload = (files: File[]) => console.log("Upload:", files);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container-public py-4">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Design System", isCurrentPage: true },
            ]}
          />
        </div>
      </header>

      <main className="container-public py-8 md:py-12 lg:py-16">
        {/* Hero Section */}
        <section className="mb-12 md:mb-16" aria-labelledby="design-system-title">
          <h1
            id="design-system-title"
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Design System — Conselhos MT
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Fundamentos visuais, tokens de design, componentes e padrões da plataforma integrada de
            gestão de conselhos estaduais e municipais. Esta página demonstra a identidade visual
            institucional definida para os três contextos: portal público, portais dos conselhos e
            ambiente administrativo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Badge variant="info">Versão 0.2.0</Badge>
            <Badge variant="success">WCAG 2.2 AA</Badge>
            <Badge variant="warning">Em desenvolvimento</Badge>
            <Badge variant="default">Source Sans 3</Badge>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Color Palette */}
        <section className="mb-12 md:mb-16" aria-labelledby="colors-title">
          <div className="flex items-center justify-between mb-6">
            <h2 id="colors-title" className="text-2xl md:text-3xl font-semibold tracking-tight">
              Paleta de Cores
            </h2>
            <p className="text-sm text-muted-foreground">
              Tokens semânticos mapeados para CSS Custom Properties
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Primária</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div
                    className="h-16 w-full rounded-md bg-primary"
                    title="--color-primary: #174638"
                  />
                  <div className="text-xs font-mono text-muted-foreground">#174638</div>
                  <div className="text-xs font-mono text-muted-foreground">hsl(158, 51%, 18%)</div>
                  <div className="text-xs font-mono text-muted-foreground">--color-primary</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Verde institucional profundo — botões primários, links ativos, destaque
                  institucional.
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Secundária / Superfícies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-2 grid-cols-2">
                  <div className="space-y-1">
                    <div
                      className="h-12 w-full rounded-md bg-secondary border border-border"
                      title="--color-secondary: #D9E0DB"
                    />
                    <div className="text-xs font-mono text-muted-foreground">#D9E0DB</div>
                    <div className="text-xs font-mono text-muted-foreground">--color-border</div>
                  </div>
                  <div className="space-y-1">
                    <div
                      className="h-12 w-full rounded-md bg-background border border-border"
                      title="--color-background: #F7F8F5"
                    />
                    <div className="text-xs font-mono text-muted-foreground">#F7F8F5</div>
                    <div className="text-xs font-mono text-muted-foreground">
                      --color-background
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div
                      className="h-12 w-full rounded-md bg-card border border-border"
                      title="--color-card: #FFFFFF"
                    />
                    <div className="text-xs font-mono text-muted-foreground">#FFFFFF</div>
                    <div className="text-xs font-mono text-muted-foreground">--color-card</div>
                  </div>
                  <div className="space-y-1">
                    <div
                      className="h-12 w-full rounded-md bg-muted border border-border"
                      title="--color-muted: #E8EBE8"
                    />
                    <div className="text-xs font-mono text-muted-foreground">#E8EBE8</div>
                    <div className="text-xs font-mono text-muted-foreground">--color-muted</div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Fundo, superfícies, bordas e elementos mute — base neutra com leve tom verde.
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Estados Semânticos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-2 grid-cols-2">
                  {[
                    {
                      name: "Sucesso",
                      color: "bg-success",
                      hex: "#1a7f3e",
                      token: "--color-success",
                    },
                    {
                      name: "Alerta",
                      color: "bg-warning",
                      hex: "#d4a800",
                      token: "--color-warning",
                    },
                    {
                      name: "Erro",
                      color: "bg-destructive",
                      hex: "#c0392b",
                      token: "--color-destructive",
                    },
                    { name: "Informação", color: "bg-info", hex: "#155B91", token: "--color-info" },
                  ].map(({ name, color, hex, token }) => (
                    <div key={name} className="space-y-1">
                      <div className={`h-12 w-full rounded-md ${color}`} />
                      <div className="text-xs font-medium">{name}</div>
                      <div className="text-xs font-mono text-muted-foreground">{hex}</div>
                      <div className="text-xs font-mono text-muted-foreground">{token}</div>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  Cores para feedback de estado — validadas para contraste AA em fundo claro e
                  escuro.
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Texto e Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-2 grid-cols-2">
                  {[
                    { name: "Principal", hex: "#17251F", token: "--color-foreground" },
                    { name: "Secundário", hex: "#5a6b63", token: "--color-muted-foreground" },
                    { name: "Link", hex: "#155B91", token: "--color-accent" },
                    { name: "Link Hover", hex: "#0f4a76", token: "--color-accent-hover" },
                  ].map(({ name, hex, token }) => (
                    <div key={name} className="space-y-1 p-2 bg-card border border-border rounded">
                      <div className="text-xs font-medium">{name}</div>
                      <div className="text-xs font-mono text-muted-foreground">{hex}</div>
                      <div className="text-xs font-mono text-muted-foreground">{token}</div>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  Hierarquia tipográfica com contraste validado — links usam azul institucional
                  distinto do verde primário.
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Typography */}
        <section className="mb-12 md:mb-16" aria-labelledby="typography-title">
          <h2
            id="typography-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Tipografia
          </h2>

          <Card>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Escala Tipográfica — Source Sans 3</h3>
                <div className="space-y-4">
                  {[
                    { size: "5xl", label: "Display Large — 3rem / 48px", className: "text-5xl" },
                    {
                      size: "4xl",
                      label: "Display Medium — 2.25rem / 36px",
                      className: "text-4xl",
                    },
                    {
                      size: "3xl",
                      label: "Display Small — 1.875rem / 30px",
                      className: "text-3xl",
                    },
                    { size: "2xl", label: "Heading 1 — 1.5rem / 24px", className: "text-2xl" },
                    { size: "xl", label: "Heading 2 — 1.25rem / 20px", className: "text-xl" },
                    { size: "lg", label: "Heading 3 — 1.125rem / 18px", className: "text-lg" },
                    { size: "base", label: "Body Large — 1rem / 16px", className: "text-base" },
                    { size: "sm", label: "Body Small — 0.875rem / 14px", className: "text-sm" },
                    { size: "xs", label: "Caption — 0.75rem / 12px", className: "text-xs" },
                  ].map(({ size, label, className }) => (
                    <div key={size} className="flex items-baseline gap-4">
                      <span className={`${className} font-normal text-foreground`}>Aa Bb Cc</span>
                      <span className="text-sm text-muted-foreground font-mono">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Pesos e Altura de Linha</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 p-4 bg-muted rounded">
                    <div className="font-normal text-base">Normal (400) — Texto base</div>
                    <div className="font-medium text-base">Médio (500) — Ênfase sutil</div>
                    <div className="font-semibold text-base">Seminegrito (600) — Títulos</div>
                    <div className="font-bold text-base">Negrito (700) — Destaque forte</div>
                  </div>
                  <div className="space-y-2 p-4 bg-muted rounded">
                    <div className="leading-tight text-base">
                      Altura apertada (1.1) — Títulos grandes
                    </div>
                    <div className="leading-snug text-base">Altura justa (1.375) — Subtítulos</div>
                    <div className="leading-normal text-base">Altura normal (1.5) — Texto base</div>
                    <div className="leading-relaxed text-base">
                      Altura relaxada (1.625) — Leitura longa
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator className="mb-8" />

        {/* Spacing & Borders */}
        <section className="mb-12 md:mb-16" aria-labelledby="spacing-title">
          <h2 id="spacing-title" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Espaçamentos, Bordas e Sombras
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Escala de Espaçamento (base 4px)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    token: "space-1",
                    value: "4px / 0.25rem",
                    usage: "Gaps mínimos, ícones inline",
                  },
                  {
                    token: "space-2",
                    value: "8px / 0.5rem",
                    usage: "Espaçamento interno compacto",
                  },
                  {
                    token: "space-3",
                    value: "12px / 0.75rem",
                    usage: "Espaçamento padrão reduzido",
                  },
                  { token: "space-4", value: "16px / 1rem", usage: "Padding padrão (base)" },
                  { token: "space-6", value: "24px / 1.5rem", usage: "Padding de seção/card" },
                  { token: "space-8", value: "32px / 2rem", usage: "Gap entre seções" },
                  { token: "space-12", value: "48px / 3rem", usage: "Margem de seção grande" },
                  { token: "space-16", value: "64px / 4rem", usage: "Padding de hero" },
                ].map(({ token, value, usage }) => (
                  <div
                    key={token}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-muted-foreground">{token}</span>
                      <span className="font-mono text-sm">{value}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{usage}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Raios de Borda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { token: "rounded-none", value: "0", label: "Sem arredondamento" },
                  { token: "rounded-sm", value: "2px / 0.125rem", label: "Mínimo" },
                  { token: "rounded", value: "4px / 0.25rem", label: "Padrão (DEFAULT)" },
                  { token: "rounded-md", value: "6px / 0.375rem", label: "Médio (--radius)" },
                  { token: "rounded-lg", value: "8px / 0.5rem", label: "Grande" },
                  { token: "rounded-xl", value: "12px / 0.75rem", label: "Extra grande" },
                  { token: "rounded-2xl", value: "16px / 1rem", label: "Muito grande" },
                  { token: "rounded-full", value: "9999px", label: "Totalmente arredondado" },
                ].map(({ token, value, label }) => (
                  <div key={token} className="flex items-center gap-3">
                    <div className={`${token} w-10 h-6 bg-primary/10 border border-primary/20`} />
                    <div className="flex-1">
                      <div className="font-mono text-sm">{token}</div>
                      <div className="text-xs text-muted-foreground">
                        {value} — {label}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Sombras</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { token: "shadow-sm", value: "0 1px 2px rgb(0 0 0 / 0.05)", label: "Sutil" },
                  {
                    token: "shadow",
                    value: "0 1px 3px / 0 1px 2px -1px",
                    label: "Padrão (DEFAULT)",
                  },
                  {
                    token: "shadow-md",
                    value: "0 4px 6px -1px / 0 2px 4px -2px",
                    label: "Média — Cards, botões",
                  },
                  {
                    token: "shadow-lg",
                    value: "0 10px 15px -3px / 0 4px 6px -4px",
                    label: "Grande — Modais, dropdowns",
                  },
                  {
                    token: "shadow-xl",
                    value: "0 20px 25px -5px / 0 8px 10px -6px",
                    label: "Extra grande — Hero, featured",
                  },
                ].map(({ token, value, label }) => (
                  <div key={token} className="flex items-center gap-3">
                    <div className={`${token} w-10 h-6 bg-white border border-border`} />
                    <div className="flex-1">
                      <div className="font-mono text-sm">{token}</div>
                      <div className="text-xs text-muted-foreground">
                        {value} — {label}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Components Demo - Basic */}
        <section className="mb-12 md:mb-16" aria-labelledby="components-title">
          <h2
            id="components-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Componentes Básicos
          </h2>

          <Tabs defaultValue="buttons" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="buttons">Botões</TabsTrigger>
              <TabsTrigger value="forms">Formulários</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
              <TabsTrigger value="data">Dados</TabsTrigger>
            </TabsList>

            <TabsContent value="buttons" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Variantes de Botão</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="default">Primário</Button>
                  <Button variant="secondary">Secundário</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destrutivo</Button>
                  <Button variant="success">Sucesso</Button>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Tamanhos</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Pequeno (sm)</Button>
                  <Button size="default">Padrão (default)</Button>
                  <Button size="lg">Grande (lg)</Button>
                  <Button size="xl">Extra Grande (xl)</Button>
                  <Button size="icon" aria-label="Ícone">
                    <Circle className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Estados</h3>
                <div className="flex flex-wrap gap-3">
                  <Button>Normal</Button>
                  <Button disabled>Desabilitado</Button>
                  <Button loading>Carregando</Button>
                  <Button asChild>
                    <a href="#" className="pointer-events-none">
                      Como Link
                    </a>
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Com Ícones</h3>
                <div className="flex flex-wrap gap-3">
                  <Button>
                    <Check className="mr-2 h-4 w-4" /> Com ícone à esquerda
                  </Button>
                  <Button variant="outline">
                    <Check className="ml-2 h-4 w-4" /> Ícone à direita
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="forms" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Campos de Entrada</h3>
                <div className="grid gap-4 md:grid-cols-2 max-w-xl">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="usuario@exemplo.gov.br" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="password">Senha</Label>
                    <Input id="password" type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="search">Busca</Label>
                    <Input id="search" type="search" placeholder="Buscar conselhos..." />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="disabled">Desabilitado</Label>
                    <Input id="disabled" disabled placeholder="Não editável" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="error">Com Erro</Label>
                    <Input
                      id="error"
                      error
                      placeholder="Valor inválido"
                      aria-describedby="error-error"
                    />
                    <p id="error-error" className="text-sm text-destructive" role="alert">
                      Email inválido
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="success">Sucesso</Label>
                    <Input id="success" value="usuario@exemplo.gov.br" readOnly />
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Textarea</h3>
                <div className="space-y-1.5 max-w-md">
                  <Label htmlFor="observacoes">Observações</Label>
                  <Textarea id="observacoes" placeholder="Digite suas observações..." />
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Select</h3>
                <div className="grid gap-4 md:grid-cols-2 max-w-xl">
                  <div className="space-y-1.5">
                    <Label htmlFor="conselho">Conselho</Label>
                    <Select>
                      <SelectTrigger id="conselho">
                        <SelectValue placeholder="Selecione um conselho" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cedrs">CEDRS — Conselho Estadual de Saúde</SelectItem>
                        <SelectItem value="cea">CEA — Conselho Estadual de Educação</SelectItem>
                        <SelectItem value="cesec">
                          CESEC — Conselho Estadual de Segurança
                        </SelectItem>
                        <SelectItem value="outro">Outro conselho municipal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="tipo-reuniao">Tipo de Reunião</Label>
                    <Select>
                      <SelectTrigger id="tipo-reuniao">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ordinaria">Ordinária</SelectItem>
                        <SelectItem value="extraordinaria">Extraordinária</SelectItem>
                        <SelectItem value="virtual">Virtual</SelectItem>
                        <SelectItem value="hibrida">Híbrida</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Checkbox</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox />
                    <span className="text-sm">Aceito os termos de uso</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked />
                    <span className="text-sm">Marcado por padrão</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer opacity-50">
                    <Checkbox disabled />
                    <span className="text-sm">Desabilitado</span>
                  </label>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Alertas</h3>
                <div className="space-y-3 max-w-2xl">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Informação</AlertTitle>
                    <AlertDescription>Mensagem informativa padrão para o usuário.</AlertDescription>
                  </Alert>
                  <Alert variant="success">
                    <Check className="h-4 w-4" />
                    <AlertTitle>Sucesso</AlertTitle>
                    <AlertDescription>
                      Operação realizada com sucesso. Os dados foram salvos.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="warning">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Atenção</AlertTitle>
                    <AlertDescription>
                      Verifique os dados antes de prosseguir. Alguns campos estão incompletos.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Erro</AlertTitle>
                    <AlertDescription>
                      Ocorreu um erro ao processar a solicitação. Tente novamente.
                    </AlertDescription>
                  </Alert>
                  <Alert variant="info">
                    <Info className="h-4 w-4" />
                    <AlertTitle>Informação</AlertTitle>
                    <AlertDescription>
                      Nova funcionalidade disponível na versão 2.1.0.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Badges</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">Padrão</Badge>
                  <Badge variant="secondary">Secundário</Badge>
                  <Badge variant="destructive">Destrutivo</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Sucesso</Badge>
                  <Badge variant="warning">Alerta</Badge>
                  <Badge variant="info">Info</Badge>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Progresso</h3>
                <div className="space-y-4 max-w-md">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span>Progresso padrão</span>
                      <span>{progressValue}%</span>
                    </div>
                    <Progress value={progressValue} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span>Indeterminado (skeleton)</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <Skeleton className="h-full w-1/3 bg-primary animate-pulse" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => setProgressValue(Math.min(100, progressValue + 10))}
                    >
                      +10%
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setProgressValue(Math.max(0, progressValue - 10))}
                    >
                      -10%
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setProgressValue(0)}>
                      Reset
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Skeletons</h3>
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton variant="circular" className="h-12 w-12" />
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                    <Card>
                      <CardContent className="space-y-3 p-4">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="data" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Tabela</h3>
                <div className="rounded-md border border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Conselho</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Próxima Reunião</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          conselho: "CEDRS",
                          tipo: "Estadual",
                          status: "Ativo",
                          proxima: "15/01/2027",
                        },
                        {
                          conselho: "CEA",
                          tipo: "Estadual",
                          status: "Ativo",
                          proxima: "22/01/2027",
                        },
                        {
                          conselho: "Conselho Municipal de Saúde - Cuiabá",
                          tipo: "Municipal",
                          status: "Pendente",
                          proxima: "—",
                        },
                        {
                          conselho: "Conselho Municipal de Educação - Várzea Grande",
                          tipo: "Municipal",
                          status: "Inativo",
                          proxima: "—",
                        },
                      ].map((row, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">{row.conselho}</TableCell>
                          <TableCell>{row.tipo}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                row.status === "Ativo"
                                  ? "success"
                                  : row.status === "Pendente"
                                    ? "warning"
                                    : "destructive"
                              }
                            >
                              {row.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{row.proxima}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              Ver
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Avatar</h3>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>CS</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>MA</AvatarFallback>
                  </Avatar>
                  <span className="text-muted-foreground">+12</span>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Breadcrumb</h3>
                <Breadcrumb
                  items={[
                    { label: "Início", href: "/" },
                    { label: "Conselhos", href: "/conselhos" },
                    { label: "CEDRS", href: "/conselhos/cedrs" },
                    { label: "Reuniões", isCurrentPage: true },
                  ]}
                />
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - DataTable */}
        <section className="mb-12 md:mb-16" aria-labelledby="datatable-title">
          <h2
            id="datatable-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            DataTable Avançada (TanStack Table)
          </h2>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                DataTable com Ordenação, Filtros, Paginação e Seleção
              </CardTitle>
            </CardHeader>
            <CardContent>
              <DataTable
                columns={columns}
                data={demoUsers}
                searchKey={["name", "email", "role"]}
                searchPlaceholder="Buscar conselheiros..."
                showSearch
                showColumnFilters
                showColumnVisibility
                showPagination
                initialPageSize={5}
                enableRowSelection
                enableSorting
                enableGlobalFilter
                enableColumnFilters
                enablePagination
                rowKey="id"
              />
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Recursos Demonstrados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Colunas tipadas com helpers (text, badge, actions)</li>
                <li>Ordenação multi-coluna (clique no cabeçalho)</li>
                <li>Busca global e filtros por coluna (dropdown "Filtros")</li>
                <li>Visibilidade de colunas (dropdown "Colunas")</li>
                <li>Paginação com seleção de itens por página</li>
                <li>Seleção de linhas com checkbox (header e rows)</li>
                <li>Estados: loading, empty, error</li>
                <li>Suporte a server-side pagination/sorting/filtering</li>
                <li>Acessibilidade: keyboard navigation, ARIA labels, focus management</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - Calendar */}
        <section className="mb-12 md:mb-16" aria-labelledby="calendar-title">
          <h2
            id="calendar-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Calendário (FullCalendar)
          </h2>

          <Tabs defaultValue="month" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="month">Mês</TabsTrigger>
              <TabsTrigger value="week">Semana</TabsTrigger>
              <TabsTrigger value="day">Dia</TabsTrigger>
              <TabsTrigger value="list">Lista</TabsTrigger>
            </TabsList>

            <TabsContent value="month" className="mt-6">
              <CalendarComponent
                events={demoEvents}
                initialView="dayGridMonth"
                height={500}
                onEventSelect={setSelectedEvent}
              />
            </TabsContent>

            <TabsContent value="week" className="mt-6">
              <CalendarComponent
                events={demoEvents}
                initialView="timeGridWeek"
                height={500}
                onEventSelect={setSelectedEvent}
              />
            </TabsContent>

            <TabsContent value="day" className="mt-6">
              <CalendarComponent
                events={demoEvents}
                initialView="timeGridDay"
                height={500}
                onEventSelect={setSelectedEvent}
              />
            </TabsContent>

            <TabsContent value="list" className="mt-6">
              <CalendarListView events={demoEvents} onEventClick={(e) => setSelectedEvent(e)} />
            </TabsContent>
          </Tabs>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Recursos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Visualizações: Mês, Semana, Dia, Lista (semana/mês)</li>
                <li>Navegação entre períodos com botões prev/next/today</li>
                <li>Localização pt-BR (nomes de meses, dias da semana)</li>
                <li>Categorias de eventos com cores e legenda</li>
                <li>Detalhes do evento em Sheet (drawer lateral) ao clicar</li>
                <li>Responsivo: muda para view "Lista" em mobile (&lt; 768px)</li>
                <li>Timezone configurável (UTC para armazenamento, local para exibição)</li>
                <li>Estados vazios e loading</li>
                <li>Acessibilidade: keyboard navigation, ARIA labels</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - File */}
        <section className="mb-12 md:mb-16" aria-labelledby="file-title">
          <h2 id="file-title" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Componentes de Documentos
          </h2>

          <Tabs defaultValue="list" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="list">FileList (Lista)</TabsTrigger>
              <TabsTrigger value="grid">FileList (Grid)</TabsTrigger>
              <TabsTrigger value="upload">FileUpload</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="mt-6">
              <FileList
                files={demoFiles}
                onDownload={(f) => alert(`Download: ${f.name}`)}
                onPreview={(f) => alert(`Preview: ${f.name}`)}
                onRemove={handleFileRemove}
                onRetry={handleFileRetry}
                layout="list"
                removable
                downloadable
                previewable
              />
            </TabsContent>

            <TabsContent value="grid" className="mt-6">
              <FileList
                files={demoFiles}
                onDownload={(f) => alert(`Download: ${f.name}`)}
                onPreview={(f) => alert(`Preview: ${f.name}`)}
                onRemove={handleFileRemove}
                onRetry={handleFileRetry}
                layout="grid"
                removable
                downloadable
                previewable
              />
            </TabsContent>

            <TabsContent value="upload" className="mt-6">
              <FileUpload
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.txt,.csv"
                maxFiles={5}
                maxSize={10 * 1024 * 1024}
                multiple
                onFilesChange={handleFileUpload}
                showFileList
              />
            </TabsContent>
          </Tabs>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">FileTypeIcon</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {[
                    { type: "application/pdf", label: "PDF" },
                    { type: "image/jpeg", label: "Imagem" },
                    { type: "video/mp4", label: "Vídeo" },
                    { type: "audio/mpeg", label: "Áudio" },
                    { type: "application/zip", label: "Arquivo" },
                    { type: "application/javascript", label: "Código" },
                    {
                      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                      label: "Planilha",
                    },
                    {
                      type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                      label: "Apresentação",
                    },
                    { type: "text/plain", label: "Texto" },
                  ].map(({ type, label }) => (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <FileTypeIcon type={type} className="h-10 w-10" />
                      <span className="text-xs text-muted-foreground">{label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">UploadProgress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <UploadProgress
                  file={{
                    id: "1",
                    name: "documento.pdf",
                    size: 2048576,
                    type: "application/pdf",
                    status: "uploading",
                    progress: 45,
                    error: undefined,
                  }}
                />
                <UploadProgress
                  file={{
                    id: "2",
                    name: "imagem.jpg",
                    size: 819200,
                    type: "image/jpeg",
                    status: "completed",
                    progress: 100,
                    error: undefined,
                  }}
                />
                <UploadProgress
                  file={{
                    id: "3",
                    name: "erro.docx",
                    size: 512000,
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    status: "error",
                    progress: 0,
                    error: "Erro ao fazer upload",
                  }}
                />
                <UploadProgress
                  file={{
                    id: "4",
                    name: "falha.docx",
                    size: 512000,
                    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                    status: "error",
                    progress: 0,
                    error: "Falha na conexão",
                  }}
                  showCancel
                  onCancel={() => {}}
                />
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - Navigation */}
        <section className="mb-12 md:mb-16" aria-labelledby="navigation-title">
          <h2
            id="navigation-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Navegação
          </h2>

          <Tabs defaultValue="navmenu" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="navmenu">NavigationMenu</TabsTrigger>
              <TabsTrigger value="sidebar">Sidebar</TabsTrigger>
              <TabsTrigger value="mobile">Mobile Nav</TabsTrigger>
              <TabsTrigger value="headers">Headers</TabsTrigger>
            </TabsList>

            <TabsContent value="navmenu" className="mt-6">
              <NavigationMenuComponent
                items={[
                  { label: "Início", href: "/", icon: <Home className="h-4 w-4" /> },
                  {
                    label: "Conselhos",
                    icon: <Building className="h-4 w-4" />,
                    children: [
                      { label: "Todos os Conselhos", href: "/conselhos" },
                      { label: "Estaduais", href: "/conselhos/estaduais" },
                      { label: "Municipais", href: "/conselhos/municipais" },
                    ],
                  },
                  {
                    label: "Reuniões",
                    icon: <Calendar className="h-4 w-4" />,
                    children: [
                      { label: "Próximas", href: "/reunioes/proximas" },
                      { label: "Passadas", href: "/reunioes/passadas" },
                      { label: "Calendário", href: "/reunioes/calendario" },
                    ],
                  },
                  {
                    label: "Documentos",
                    href: "/documentos",
                    icon: <FileText className="h-4 w-4" />,
                  },
                  { label: "Membros", href: "/membros", icon: <Users className="h-4 w-5" /> },
                ]}
              />
            </TabsContent>

            <TabsContent value="sidebar" className="mt-6">
              <div className="flex h-96 border border-border rounded-lg overflow-hidden">
                <Sidebar
                  isOpen={true}
                  onClose={() => {}}
                  collapsed={false}
                  onToggleCollapse={() => {}}
                  items={[
                    {
                      label: "Dashboard",
                      href: "/admin",
                      icon: <LayoutDashboard className="h-5 w-5" />,
                    },
                    {
                      label: "Conselhos",
                      href: "/admin/conselhos",
                      icon: <Building className="h-5 w-5" />,
                    },
                    {
                      label: "Membros",
                      href: "/admin/membros",
                      icon: <Users className="h-5 w-5" />,
                      badge: "12",
                    },
                    {
                      label: "Reuniões",
                      href: "/admin/reunioes",
                      icon: <Calendar className="h-5 w-5" />,
                    },
                    {
                      label: "Documentos",
                      href: "/admin/documentos",
                      icon: <FileText className="h-5 w-5" />,
                    },
                    {
                      label: "Configurações",
                      href: "/admin/config",
                      icon: <Settings className="h-5 w-5" />,
                    },
                  ]}
                />
                <div className="flex-1 p-8 text-center text-muted-foreground">
                  Conteúdo da página administrativa
                </div>
              </div>
            </TabsContent>

            <TabsContent value="mobile" className="mt-6">
              <MobileNavigation items={navItems} onClose={() => {}} />
              <p className="mt-4 text-sm text-muted-foreground">
                Abra o DevTools e use o device toolbar (mobile) para ver a navegação mobile em ação.
              </p>
            </TabsContent>

            <TabsContent value="headers" className="mt-6 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">PageHeader</CardTitle>
                </CardHeader>
                <CardContent>
                  <PageHeader
                    title="Gestão de Conselheiros"
                    description="Gerencie os membros dos conselhos, suas funções e status."
                    action={
                      <Button>
                        <User className="mr-2 h-4 w-4" /> Novo Conselheiro
                      </Button>
                    }
                    breadcrumb={[
                      { label: "Início", href: "/" },
                      { label: "Admin", href: "/admin" },
                      { label: "Conselheiros" },
                    ]}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">SectionHeader</CardTitle>
                </CardHeader>
                <CardContent>
                  <SectionHeader
                    title="Filtros e Ações"
                    description="Configure os filtros para refinar a lista de conselheiros."
                    action={
                      <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filtrar
                      </Button>
                    }
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">CouncilSwitcher</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="max-w-xs">
                    <CouncilSwitcher
                      councils={councils}
                      currentCouncilId="cedrs"
                      onChange={(id) => console.log(id)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">UserMenu</CardTitle>
                </CardHeader>
                <CardContent>
                  <UserMenu user={user} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - Operational */}
        <section className="mb-12 md:mb-16" aria-labelledby="operational-title">
          <h2
            id="operational-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Componentes Operacionais
          </h2>

          <Tabs defaultValue="filter" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="filter">FilterBar</TabsTrigger>
              <TabsTrigger value="search">SearchInput</TabsTrigger>
              <TabsTrigger value="pagination">Pagination</TabsTrigger>
              <TabsTrigger value="dates">Date Pickers</TabsTrigger>
            </TabsList>

            <TabsContent value="filter" className="mt-6 space-y-6">
              <FilterBar
                filters={[
                  { key: "search", label: "Busca", type: "text", placeholder: "Buscar..." },
                  {
                    key: "status",
                    label: "Status",
                    type: "select",
                    options: [
                      { value: "", label: "Todos" },
                      { value: "ativo", label: "Ativo" },
                      { value: "pendente", label: "Pendente" },
                      { value: "inativo", label: "Inativo" },
                    ],
                  },
                  {
                    key: "category",
                    label: "Categoria",
                    type: "select",
                    options: [
                      { value: "", label: "Todas" },
                      { value: "conselheiro", label: "Conselheiro" },
                      { value: "secretario", label: "Secretário" },
                      { value: "presidente", label: "Presidente" },
                    ],
                  },
                  { key: "date", label: "Data", type: "date", placeholder: "Selecionar data" },
                ]}
                values={filterValues}
                onChange={(key, value) => setFilterValues((prev) => ({ ...prev, [key]: value }))}
                onClear={() => setFilterValues({ search: "", status: "", category: "", date: "" })}
              />
            </TabsContent>

            <TabsContent value="search" className="mt-6">
              <SearchInput
                value={filterValues.search}
                onChange={(v) => setFilterValues((prev) => ({ ...prev, search: v }))}
                placeholder="Buscar conselheiros, reuniões, documentos..."
                onClear={() => setFilterValues((prev) => ({ ...prev, search: "" }))}
              />
            </TabsContent>

            <TabsContent value="pagination" className="mt-6">
              <Pagination
                currentPage={paginationPage}
                totalPages={5}
                totalItems={47}
                pageSize={10}
                onPageChange={setPaginationPage}
                onPageSizeChange={(size) => console.log("Page size:", size)}
                showPageSize
                showTotal
              />
            </TabsContent>

            <TabsContent value="dates" className="mt-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">DatePicker</h3>
                <DatePicker
                  value={dateValue}
                  onChange={setDateValue}
                  placeholder="Selecionar data"
                />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-4">DateRangePicker</h3>
                <DateRangePicker value={dateRange} onChange={setDateRange} placeholder="Período" />
              </div>
            </TabsContent>
          </Tabs>

          <Separator className="my-6" />

          <Tabs defaultValue="states" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="states">Estados</TabsTrigger>
              <TabsTrigger value="dialogs">Dialogs/Toast</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="desc">DescriptionList</TabsTrigger>
            </TabsList>

            <TabsContent value="states" className="mt-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">StatusBadge</h3>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status="default" label="Padrão" />
                  <StatusBadge status="success" label="Sucesso" />
                  <StatusBadge status="warning" label="Alerta" />
                  <StatusBadge status="destructive" label="Erro" />
                  <StatusBadge status="info" label="Info" />
                  <StatusBadge status="pending" label="Pendente" />
                  <StatusBadge status="processing" label="Processando" />
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">EmptyState</h3>
                <EmptyState
                  title="Nenhum conselheiro encontrado"
                  description="Comece adicionando um novo conselheiro ao sistema."
                  action={
                    <Button>
                      <User className="mr-2 h-4 w-4" /> Adicionar Conselheiro
                    </Button>
                  }
                />
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">ErrorState</h3>
                <ErrorState
                  title="Erro ao carregar dados"
                  description="Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
                  onRetry={() => console.log("Retry")}
                />
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">LoadingState</h3>
                <div className="flex flex-wrap gap-8">
                  <LoadingState variant="spinner" size="md" text="Carregando..." />
                  <LoadingState variant="dots" size="md" text="Processando..." />
                  <LoadingState variant="skeleton" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dialogs" className="mt-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-4">ConfirmDialog</h3>
                <Button onClick={() => setConfirmOpen(true)} variant="destructive">
                  Abrir Confirmação
                </Button>
                <ConfirmDialog
                  open={confirmOpen}
                  onOpenChange={setConfirmOpen}
                  title="Excluir conselheiro?"
                  description="Esta ação não pode ser desfeita. O conselheiro será removido permanentemente."
                  confirmLabel="Excluir"
                  onConfirm={() => {
                    setConfirmOpen(false);
                    alert("Excluído!");
                  }}
                />
              </div>

              <Separator />

              <div>
                <h3 className="text-lg font-medium mb-4">Toast</h3>
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => setToastVisible(true)}>Mostrar Toast</Button>
                </div>
                {toastVisible && (
                  <Toast
                    title="Operação realizada"
                    description="Os dados foram salvos com sucesso."
                    variant="success"
                    onClose={() => setToastVisible(false)}
                  />
                )}
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="mt-6">
              <Timeline items={demoTimeline} />
            </TabsContent>

            <TabsContent value="desc" className="mt-6">
              <DescriptionList
                items={[
                  { label: "Nome", value: "João Silva", hint: "Nome completo do conselheiro" },
                  { label: "Email", value: "joao@exemplo.gov.br", hint: "Email institucional" },
                  {
                    label: "Função",
                    value: "Conselheiro Titular",
                    hint: "Função exercida no conselho",
                  },
                  {
                    label: "Status",
                    value: <StatusBadge status="success" label="Ativo" />,
                    hint: "Situação atual",
                  },
                  { label: "Posse", value: "15/01/2024", hint: "Data de posse no cargo" },
                  { label: "Mandato", value: "2024-2028", hint: "Período do mandato" },
                ]}
              />
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mb-8" />

        {/* Advanced Components - Forms */}
        <section className="mb-12 md:mb-16" aria-labelledby="forms-advanced-title">
          <h2
            id="forms-advanced-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Formulários Avançados (RHF + Zod)
          </h2>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">FormLayout com Validação Schema-First</CardTitle>
            </CardHeader>
            <CardContent>
              <FormLayout
                config={{
                  schema: formSchema,
                  sections: formSections,
                  onSubmit: async (data) => {
                    console.log("Submit:", data);
                    alert("Formulário enviado! Ver console.");
                  },
                  submitLabel: "Salvar Conselheiro",
                  cancelLabel: "Cancelar",
                }}
              />
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">Componentes de Formulário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormErrorSummary
                errors={{
                  email: { message: "Email inválido" },
                  nome: { message: "Nome é obrigatório" },
                }}
              />
              <FormSuccessMessage message="Conselheiro salvo com sucesso!" />
            </CardContent>
          </Card>
        </section>

        <Separator className="mb-8" />

        {/* Layout Examples */}
        <section className="mb-12 md:mb-16" aria-labelledby="layout-title">
          <h2 id="layout-title" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Exemplos de Layout
          </h2>

          <Tabs defaultValue="public" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="public">Portal Público</TabsTrigger>
              <TabsTrigger value="council">Portal do Conselho</TabsTrigger>
              <TabsTrigger value="admin">Área Administrativa</TabsTrigger>
            </TabsList>

            <TabsContent value="public" className="mt-6 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Estrutura do Portal Público Estadual</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-4 bg-muted rounded grid gap-2 md:grid-cols-3">
                    <div className="bg-card p-3 rounded border border-border">
                      Header Institucional
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Navegação Principal
                    </div>
                    <div className="bg-card p-3 rounded border border-border">Busca Global</div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Hero: Título + Apresentação + Próxima Reunião
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Agenda (Lista Cronológica)
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Documentos Recentes
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Composição do Conselho
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Diretório Municipal
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Comunicação Institucional
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Rodapé Institucional
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="council" className="mt-6 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Estrutura do Portal Individual do Conselho
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-4 bg-muted rounded grid gap-2 md:grid-cols-3">
                    <div className="bg-card p-3 rounded border border-border">
                      Header com Identificação do Conselho
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Navegação Contextual
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Seletor de Conselho (Admin)
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Hero: Nome do Conselho + Próxima Reunião
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Informações Institucionais
                    </div>
                    <div className="bg-card p-3 rounded border border-border">Agenda Pública</div>
                    <div className="bg-card p-3 rounded border border-border">
                      Documentos Públicos
                    </div>
                    <div className="bg-card p-3 rounded border border-border">
                      Notícias e Comunicados
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Rodapé com Branding Compartilhado
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="admin" className="mt-6 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Estrutura da Área Administrativa</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-4 bg-muted rounded grid gap-2 md:grid-cols-4">
                    <div className="md:col-span-4 bg-card p-3 rounded border border-border">
                      Top Bar: Logo + Busca + Usuário + Notificações + Troca de Conselho
                    </div>
                    <div className="md:col-span-1 md:row-span-4 bg-card p-3 rounded border border-border h-64">
                      Sidebar: Navegação Lateral Colapsável
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Breadcrumb + Título da Página + Ação Principal
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Filtros + Tabela de Dados Densa (TanStack Table)
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Formulários com Validação (RHF + Zod)
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Calendário com Alternativa em Lista (FullCalendar)
                    </div>
                    <div className="md:col-span-3 bg-card p-3 rounded border border-border">
                      Modais / Drawers para Ações Contextuais
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator className="mb-8" />

        {/* Accessibility */}
        <section className="mb-12 md:mb-16" aria-labelledby="accessibility-title">
          <h2
            id="accessibility-title"
            className="text-2xl md:text-3xl font-semibold tracking-tight mb-6"
          >
            Acessibilidade — WCAG 2.2 AA
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Check className="h-5 w-5 text-success" /> Contraste Validado
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Todas as combinações testadas com axe-core e verificação manual.</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Texto: 4.5:1 mínimo (AA)</li>
                  <li>Texto grande: 3:1 mínimo (AA)</li>
                  <li>Componentes UI: 3:1 mínimo (AA)</li>
                  <li>Estados de foco: 3:1 mínimo</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Check className="h-5 w-5 text-success" /> Navegação por Teclado
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Todos os elementos interativos acessíveis via Tab.</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ordem de foco lógica</li>
                  <li>Skip link no topo</li>
                  <li>Focus visible em todos os elementos</li>
                  <li>Focus trap em modais</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Check className="h-5 w-5 text-success" /> Leitores de Tela
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Semântica HTML correta e ARIA quando necessário.</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Labels associados a inputs</li>
                  <li>Roles e states ARIA</li>
                  <li>Live regions para feedback</li>
                  <li>Alt text em imagens</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Check className="h-5 w-5 text-success" /> Redução de Movimento
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>Respeita prefers-reduced-motion.</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Animações desativadas</li>
                  <li>Transições instantâneas</li>
                  <li>Conteúdo não ocultado</li>
                  <li>Auto-play pausado</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator className="mb-8" />

        {/* Tokens Reference */}
        <section className="mb-12 md:mb-16" aria-labelledby="tokens-title">
          <h2 id="tokens-title" className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Referência Rápida — CSS Custom Properties
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-medium">Token</th>
                  <th className="text-left p-3 font-medium">Valor (Light)</th>
                  <th className="text-left p-3 font-medium">Uso</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "--color-primary",
                    "hsl(158, 51%, 18%)",
                    "Botões primários, links ativos, destaque institucional",
                  ],
                  ["--color-primary-foreground", "hsl(0, 0%, 100%)", "Texto sobre primário"],
                  [
                    "--color-secondary",
                    "hsl(130, 24%, 86%)",
                    "Botões secundários, backgrounds sutis",
                  ],
                  ["--color-secondary-foreground", "hsl(158, 23%, 12%)", "Texto sobre secundário"],
                  ["--color-accent", "hsl(213, 75%, 33%)", "Links, ações de navegação"],
                  ["--color-accent-foreground", "hsl(0, 0%, 100%)", "Texto sobre accent"],
                  ["--color-background", "hsl(90, 20%, 97%)", "Fundo principal da página"],
                  ["--color-foreground", "hsl(158, 23%, 12%)", "Texto principal"],
                  ["--color-card", "hsl(0, 0%, 100%)", "Superfície de cards"],
                  ["--color-card-foreground", "hsl(158, 23%, 12%)", "Texto em cards"],
                  ["--color-muted", "hsl(130, 24%, 86%)", "Backgrounds sutis, placeholders"],
                  [
                    "--color-muted-foreground",
                    "hsl(130, 15%, 45%)",
                    "Texto secundário, descriptions",
                  ],
                  ["--color-border", "hsl(130, 24%, 86%)", "Bordas padrão"],
                  ["--color-destructive", "hsl(0, 75%, 45%)", "Ações destrutivas, erros"],
                  ["--color-success", "hsl(158, 51%, 28%)", "Estados de sucesso"],
                  ["--color-warning", "hsl(45, 90%, 50%)", "Estados de alerta"],
                  ["--color-info", "hsl(213, 75%, 33%)", "Estados informativos"],
                  ["--radius", "0.375rem (6px)", "Raio de borda base"],
                  ["--font-sans", "'Source Sans 3', system-ui", "Fonte principal"],
                  ["--font-heading", "'Source Sans 3', system-ui", "Fonte para títulos"],
                  ["--font-mono", "'JetBrains Mono', monospace", "Fonte monoespaçada"],
                ].map(([token, value, usage]) => (
                  <tr key={token} className="border-b border-border/50">
                    <td className="p-3 font-mono">{token}</td>
                    <td className="p-3 font-mono">{value}</td>
                    <td className="p-3 text-muted-foreground">{usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer Note */}
        <section className="mb-8" aria-labelledby="notes-title">
          <h3 id="notes-title" className="text-lg font-medium mb-4">
            Notas Importantes
          </h3>
          <Card className="border-border bg-background">
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                <strong>Dados demonstrativos:</strong> Todos os conteúdos nesta página são fictícios
                e servem apenas para demonstração visual do design system.
              </p>
              <p>
                <strong>Paleta preliminar:</strong> As cores (#174638, #17251F, #F7F8F5, #D9E0DB,
                #155B91) são propostas iniciais sujeitas à aprovação da marca oficial do
                CEDRS/Plataforma.
              </p>
              <p>
                <strong>Fonte:</strong> Source Sans 3 é a família tipográfica proposta. Deve ser
                servida localmente (self-hosted) para evitar dependência externa no build.
              </p>
              <p>
                <strong>Ambiente:</strong> Esta página está disponível apenas em ambiente de
                desenvolvimento (<code>/design-system</code>).
              </p>
              <p>
                <strong>Próximos passos:</strong> SDD-01/01.05 — Layout institucional público.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-border bg-background/50 py-8">
        <div className="container-public text-center text-sm text-muted-foreground">
          <p>
            Conselhos MT — Design System v0.2.0 | Desenvolvido para a plataforma integrada de gestão
            de conselhos estaduais e municipais
          </p>
        </div>
      </footer>
    </div>
  );
}
