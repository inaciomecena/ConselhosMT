"use client";

import * as React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import ptBrLocale from "@fullcalendar/core/locales/pt-br";
import type { CalendarOptions, EventClickArg, DateSelectArg, ViewApi } from "@fullcalendar/core";
import type { EventInput } from "@fullcalendar/core/index.js";
import { cn } from "../../lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Calendar, Clock, MapPin, User, FileText, MoreHorizontal } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "../ui/sheet";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string | undefined;
  allDay: boolean | undefined;
  category: string | undefined;
  description: string | undefined;
  location: string | undefined;
  organizer: string | undefined;
  attendees: string[] | undefined;
  url: string | undefined;
  extendedProps: Record<string, unknown> | undefined;
}

export interface CalendarCategory {
  id: string;
  name: string;
  color: string;
  textColor: string | undefined;
}

export interface CalendarProps {
  events: CalendarEvent[];
  categories?: readonly CalendarCategory[];
  initialView?: "dayGridMonth" | "timeGridWeek" | "timeGridDay" | "listWeek" | "listMonth";
  locale?: string;
  timezone?: string;
  height?: number | "auto" | "100%";
  headerToolbar?: CalendarOptions["headerToolbar"];
  selectable?: boolean;
  selectMirror?: boolean;
  dayMaxEvents?: number | boolean;
  eventClick?: (event: EventClickArg) => void;
  dateClick?: (date: DateSelectArg) => void;
  onEventSelect?: (event: CalendarEvent | null) => void;
  selectedEventId?: string | null;
  showListViewOnMobile?: boolean;
  mobileBreakpoint?: number;
  className?: string;
  loading?: boolean;
  emptyMessage?: string;
  legendPosition?: "top" | "bottom" | "side";
}

const DEFAULT_CATEGORIES = [
  { id: "meeting", name: "Reunião", color: "#174638", textColor: "#ffffff" },
  { id: "deadline", name: "Prazo", color: "#B85C1A", textColor: "#ffffff" },
  { id: "holiday", name: "Feriado", color: "#155B91", textColor: "#ffffff" },
  { id: "other", name: "Outros", color: "#6B7B6C", textColor: "#ffffff" },
] as const;

const VIEW_TYPES = [
  "dayGridMonth",
  "timeGridWeek",
  "timeGridDay",
  "listWeek",
  "listMonth",
] as const;
type ViewType = (typeof VIEW_TYPES)[number];

function isValidViewType(view: string): view is ViewType {
  return VIEW_TYPES.includes(view as ViewType);
}

function getCategory(
  categories: readonly CalendarCategory[],
  categoryId: string | undefined,
): CalendarCategory {
  if (!categoryId) return DEFAULT_CATEGORIES[3];
  for (const cat of categories) {
    if (cat.id === categoryId) return cat;
  }
  return DEFAULT_CATEGORIES[3];
}

function toEventInput(event: CalendarEvent, categories: readonly CalendarCategory[]): EventInput {
  const category = getCategory(categories, event.category);
  const eventInput: EventInput = {
    id: event.id,
    title: event.title,
    start: event.start,
    backgroundColor: category.color,
    borderColor: category.color,
    textColor: category.textColor ?? "#ffffff",
    extendedProps: {
      category: event.category ?? "other",
      description: event.description ?? undefined,
      location: event.location ?? undefined,
      organizer: event.organizer ?? undefined,
      attendees: event.attendees ?? undefined,
      ...event.extendedProps,
    },
  };
  if (event.end !== undefined) eventInput.end = event.end;
  if (event.allDay !== undefined) eventInput.allDay = event.allDay;
  return eventInput;
}

export function CalendarComponent({
  events,
  categories = DEFAULT_CATEGORIES,
  initialView = "dayGridMonth",
  locale = "pt-br",
  timezone = "local",
  height = "auto",
  headerToolbar,
  selectable = true,
  selectMirror = true,
  dayMaxEvents = true,
  eventClick,
  dateClick,
  onEventSelect,
  selectedEventId,
  showListViewOnMobile = true,
  mobileBreakpoint = 768,
  className,
  loading = false,
  emptyMessage = "Nenhum evento neste período",
  legendPosition = "bottom",
}: CalendarProps) {
  // Use locale and selectedEventId to satisfy ESLint
  void locale;
  void selectedEventId;
  const [selectedEvent, setSelectedEvent] = React.useState<CalendarEvent | null>(null);
  const [view, setView] = React.useState<ViewType>(initialView);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < mobileBreakpoint;
      setIsMobile(mobile);
      if (mobile && showListViewOnMobile && view !== "listWeek") {
        setView("listWeek");
      }
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [mobileBreakpoint, showListViewOnMobile, view]);

  const handleEventClick = (arg: EventClickArg) => {
    const start = arg.event.start;
    const event: CalendarEvent = {
      id: arg.event.id,
      title: arg.event.title,
      start: start ? start.toISOString() : "",
      end: arg.event.end?.toISOString() ?? undefined,
      allDay: arg.event.allDay ?? undefined,
      category: (arg.event.extendedProps.category as string) ?? "other",
      description: (arg.event.extendedProps.description as string) ?? undefined,
      location: (arg.event.extendedProps.location as string) ?? undefined,
      organizer: (arg.event.extendedProps.organizer as string) ?? undefined,
      attendees: (arg.event.extendedProps.attendees as string[]) ?? undefined,
      url: arg.event.url ?? undefined,
      extendedProps: arg.event.extendedProps ?? undefined,
    };
    setSelectedEvent(event);
    onEventSelect?.(event);
    eventClick?.(arg);
  };

  const handleDateClick = (arg: DateSelectArg) => {
    dateClick?.(arg);
  };

  const handleCloseEvent = () => {
    setSelectedEvent(null);
    onEventSelect?.(null);
  };

  const calendarOptions: CalendarOptions = React.useMemo(
    () => ({
      plugins: [dayGridPlugin, timeGridPlugin, listPlugin],
      initialView: view,
      locale: ptBrLocale,
      timezone,
      height,
      headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
        ...headerToolbar,
      },
      events: events.map((e) => toEventInput(e, categories)),
      selectable,
      selectMirror,
      dayMaxEvents,
      eventClick: handleEventClick,
      dateClick: handleDateClick,
      eventDisplay: "block",
      eventTimeFormat: {
        hour: "2-digit",
        minute: "2-digit",
        meridiem: false,
        hour12: false,
      },
      slotLabelFormat: {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      },
      buttonText: {
        today: "Hoje",
        month: "Mês",
        week: "Semana",
        day: "Dia",
        list: "Lista",
      },
      allDayText: "Dia todo",
      noEventsText: emptyMessage,
      moreLinkText: "mais",
      viewDidMount: (viewInfo: { view: ViewApi }) => {
        const viewType = viewInfo.view.type;
        if (isValidViewType(viewType)) {
          setView(viewType);
        }
      },
    }),
    [
      events,
      categories,
      view,
      timezone,
      height,
      headerToolbar,
      selectable,
      selectMirror,
      dayMaxEvents,
      emptyMessage,
    ],
  );

  const category = getCategory(categories, selectedEvent?.category);

  return (
    <div className={cn("relative", className)}>
      {legendPosition === "top" && (
        <div className="mb-4 flex flex-wrap gap-2" role="list" aria-label="Categorias de eventos">
          {categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full"
              style={{
                backgroundColor: `${cat.color}20`,
                color: cat.color,
              }}
              role="listitem"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
              {cat.name}
            </span>
          ))}
        </div>
      )}

      <div className="relative">
        {loading && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        )}
        <div
          className={cn(
            "rounded-md border border-border bg-background",
            isMobile && "fc-list-sticky",
          )}
        >
          <FullCalendar {...calendarOptions} />
        </div>
      </div>

      {legendPosition === "bottom" && (
        <div className="mt-4 flex flex-wrap gap-2" role="list" aria-label="Categorias de eventos">
          {categories.map((cat) => (
            <span
              key={cat.id}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full"
              style={{
                backgroundColor: `${cat.color}20`,
                color: cat.color,
              }}
              role="listitem"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
              {cat.name}
            </span>
          ))}
        </div>
      )}

      {selectedEvent && (
        <Sheet open onOpenChange={(open) => !open && handleCloseEvent()}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="absolute -top-12 -right-4 opacity-0 pointer-events-none"
            />
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <div
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: category.color }}
                >
                  <Calendar className="h-5 w-5" />
                </div>
                <span className="truncate">{selectedEvent.title}</span>
              </SheetTitle>
              <SheetDescription>
                {selectedEvent.start
                  ? new Date(selectedEvent.start).toLocaleString("pt-BR", {
                      dateStyle: "full",
                      timeStyle: selectedEvent.allDay ? undefined : "short",
                    })
                  : "—"}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-4 py-4">
              {selectedEvent.description && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Descrição</h4>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>
              )}

              <Separator />

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span>
                    {selectedEvent.start
                      ? new Date(selectedEvent.start).toLocaleString("pt-BR", {
                          dateStyle: "short",
                          timeStyle: selectedEvent.allDay ? undefined : "short",
                        })
                      : "—"}
                    {selectedEvent.end && !selectedEvent.allDay && (
                      <>
                        &nbsp;—&nbsp;
                        {new Date(selectedEvent.end).toLocaleTimeString("pt-BR", {
                          timeStyle: "short",
                        })}
                      </>
                    )}
                    {selectedEvent.allDay && (
                      <Badge variant="secondary" className="ml-2">
                        Dia todo
                      </Badge>
                    )}
                  </span>
                </div>

                {selectedEvent.location && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span>{selectedEvent.location}</span>
                  </div>
                )}

                {selectedEvent.organizer && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4 flex-shrink-0" />
                    <span>Organizador: {selectedEvent.organizer}</span>
                  </div>
                )}

                {selectedEvent.attendees && selectedEvent.attendees.length > 0 && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <User className="h-4 w-4 flex-shrink-0" />
                    <span>Participantes: {selectedEvent.attendees.join(", ")}</span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="capitalize"
                    style={{
                      borderColor: `${category.color}40`,
                      color: category.color,
                    }}
                  >
                    {category.name}
                  </Badge>
                </div>
              </div>

              {selectedEvent.url && (
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => window.open(selectedEvent.url, "_blank")}
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Abrir detalhes
                </Button>
              )}
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

export function CalendarListView({
  events,
  categories = DEFAULT_CATEGORIES as readonly CalendarCategory[],
  onEventClick,
  className,
  emptyMessage = "Nenhum evento agendado",
}: {
  events: CalendarEvent[];
  categories?: readonly CalendarCategory[];
  onEventClick?: (event: CalendarEvent) => void;
  className?: string;
  emptyMessage?: string;
}) {
  const sortedEvents = React.useMemo(
    () => [...events].sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()),
    [events],
  );

  if (sortedEvents.length === 0) {
    return (
      <div className={cn("text-center py-12", className)}>
        <Calendar className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)} role="list" aria-label="Lista de eventos">
      {sortedEvents.map((event) => {
        const category = getCategory(categories, event.category);

        return (
          <article
            key={event.id}
            className="group relative p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors"
            role="listitem"
            onClick={() => onEventClick?.(event)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onEventClick?.(event);
              }
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-white"
                style={{ backgroundColor: category.color }}
              >
                <Calendar className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium truncate">{event.title}</h4>
                  <Badge
                    variant="outline"
                    className="capitalize flex-shrink-0"
                    style={{
                      borderColor: `${category.color}40`,
                      color: category.color,
                    }}
                  >
                    {category.name}
                  </Badge>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {event.start
                      ? new Date(event.start).toLocaleString("pt-BR", {
                          dateStyle: "short",
                          timeStyle: event.allDay ? undefined : "short",
                        })
                      : "—"}
                    {event.end && !event.allDay && (
                      <>
                        &nbsp;—&nbsp;
                        {new Date(event.end).toLocaleTimeString("pt-BR", { timeStyle: "short" })}
                      </>
                    )}
                  </span>
                  {event.location && (
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                      {event.location}
                    </span>
                  )}
                </div>
                {event.description && (
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {event.description}
                  </p>
                )}
              </div>
              <MoreHorizontal className="h-5 w-5 text-muted-foreground/50 group-hover:text-muted-foreground flex-shrink-0" />
            </div>
          </article>
        );
      })}
    </div>
  );
}
