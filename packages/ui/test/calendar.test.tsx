import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";

import {
  CalendarComponent,
  CalendarListView,
  type CalendarEvent,
  type CalendarCategory,
} from "../src/components/ui/calendar";

const categories: CalendarCategory[] = [
  { id: "meeting", name: "Reunião", color: "#174638", textColor: "#ffffff" },
  { id: "deadline", name: "Prazo", color: "#B85C1A", textColor: "#ffffff" },
  { id: "holiday", name: "Feriado", color: "#155B91", textColor: "#ffffff" },
];

const events: CalendarEvent[] = [
  {
    id: "1",
    title: "Reunião de Planejamento",
    start: "2026-01-15T09:00:00",
    end: "2026-01-15T10:00:00",
    allDay: false,
    category: "meeting",
    description: "Reunião mensal de planejamento",
    location: "Sala de Reuniões A",
    organizer: "Coordenador",
    attendees: ["Fulano", "Cicrano"],
    url: "https://example.com/evento/1",
    extendedProps: { category: "meeting" },
  },
  {
    id: "2",
    title: "Prazo de Entrega",
    start: "2026-01-20T00:00:00",
    end: undefined,
    allDay: true,
    category: "deadline",
    description: "Entrega do relatório anual",
    location: undefined,
    organizer: undefined,
    attendees: undefined,
    url: undefined,
    extendedProps: { category: "deadline" },
  },
  {
    id: "3",
    title: "Feriado Municipal",
    start: "2026-01-25T00:00:00",
    end: undefined,
    allDay: true,
    category: "holiday",
    description: undefined,
    location: undefined,
    organizer: undefined,
    attendees: undefined,
    url: undefined,
    extendedProps: { category: "holiday" },
  },
];

describe("CalendarComponent", () => {
  const onEventSelect = vi.fn();
  const eventClick = vi.fn();
  const dateClick = vi.fn();

  it("renders calendar with events", () => {
    render(
      <CalendarComponent
        events={events}
        categories={categories}
        onEventSelect={onEventSelect}
        eventClick={eventClick}
        dateClick={dateClick}
      />,
    );
    // FullCalendar renders events; we check for event titles
    expect(screen.getByText("Reunião de Planejamento")).toBeInTheDocument();
    expect(screen.getByText("Prazo de Entrega")).toBeInTheDocument();
    expect(screen.getByText("Feriado Municipal")).toBeInTheDocument();
  });

  it("renders with default view month", () => {
    render(<CalendarComponent events={events} categories={categories} />);
    expect(screen.getByText("Mês")).toBeInTheDocument(); // buttonText.month
  });

  it("shows category legend", () => {
    render(<CalendarComponent events={events} categories={categories} />);
    expect(screen.getByText("Reunião")).toBeInTheDocument();
    expect(screen.getByText("Prazo")).toBeInTheDocument();
    expect(screen.getByText("Feriado")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    render(
      <CalendarComponent events={[]} categories={categories} loading />,
    );
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows empty message when no events", () => {
    render(
      <CalendarComponent events={[]} categories={categories} emptyMessage="Sem eventos" />,
    );
    expect(screen.getByText("Sem eventos")).toBeInTheDocument();
  });

  it("calls onEventSelect when event is clicked", () => {
    render(
      <CalendarComponent
        events={events}
        categories={categories}
        onEventSelect={onEventSelect}
      />,
    );
    // Click on an event element
    fireEvent.click(screen.getByText("Reunião de Planejamento"));
    // Note: FullCalendar event click handler may not fire in jsdom
    // The onEventSelect callback is wired through handleEventClick
    expect(onEventSelect).toHaveBeenCalled();
  });

  it("supports selectedEventId prop", () => {
    render(
      <CalendarComponent
        events={events}
        categories={categories}
        selectedEventId="1"
      />,
    );
    expect(screen.getByText("Reunião de Planejamento")).toBeInTheDocument();
  });

  it("supports custom headerToolbar", () => {
    render(
      <CalendarComponent
        events={events}
        categories={categories}
        headerToolbar={{ left: "today", center: "title", right: "" }}
      />,
    );
    expect(screen.getByText("Hoje")).toBeInTheDocument();
  });

  it("supports showListViewOnMobile", () => {
    render(
      <CalendarComponent
        events={events}
        categories={categories}
        showListViewOnMobile
        mobileBreakpoint={768}
      />,
    );
    expect(screen.getByText("Reunião de Planejamento")).toBeInTheDocument();
  });

  it("renders allDay events with badge", () => {
    render(<CalendarComponent events={events} categories={categories} />);
    // All-day events should render; check for the event
    expect(screen.getByText("Prazo de Entrega")).toBeInTheDocument();
  });

  it("renders events with and without end date", () => {
    render(<CalendarComponent events={events} categories={categories} />);
    expect(screen.getByText("Reunião de Planejamento")).toBeInTheDocument(); // has end
    expect(screen.getByText("Feriado Municipal")).toBeInTheDocument(); // no end
  });
});

describe("CalendarListView", () => {
  const onEventClick = vi.fn();

  it("renders list of events", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByText("Reunião de Planejamento")).toBeInTheDocument();
    expect(screen.getByText("Prazo de Entrega")).toBeInTheDocument();
    expect(screen.getByText("Feriado Municipal")).toBeInTheDocument();
  });

  it("shows empty message when no events", () => {
    render(
      <CalendarListView
        events={[]}
        categories={categories}
        onEventClick={onEventClick}
        emptyMessage="Nenhum evento agendado"
      />,
    );
    expect(screen.getByText("Nenhum evento agendado")).toBeInTheDocument();
  });

  it("sorts events by start date", () => {
    const unsortedEvents = [
      events[2], // Jan 25
      events[0], // Jan 15
      events[1], // Jan 20
    ];
    render(
      <CalendarListView
        events={unsortedEvents}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    // First event should be Jan 15 (Reunião de Planejamento)
    const firstEvent = screen.getAllByRole("listitem")[0];
    expect(firstElement(firstEvent)).toContain("Reunião de Planejamento");
  });

  it("calls onEventClick when event item is clicked", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    fireEvent.click(screen.getByText("Reunião de Planejamento").closest("article")!);
    expect(onEventClick).toHaveBeenCalledWith(events[0]);
  });

  it("handles keyboard Enter on event item", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    const firstItem = screen.getAllByRole("listitem")[0];
    fireEvent.keyDown(firstItem, { key: "Enter" });
    expect(onEventClick).toHaveBeenCalledWith(events[0]);
  });

  it("displays category badge for each event", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByText("Reunião")).toBeInTheDocument();
    expect(screen.getByText("Prazo")).toBeInTheDocument();
    expect(screen.getByText("Feriado")).toBeInTheDocument();
  });

  it("displays date and time in pt-BR format", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    // Check pt-BR date formatting
    expect(screen.getByText(/15\/01\/2026/)).toBeInTheDocument();
  });

  it("shows location when available", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByText("Sala de Reuniões A")).toBeInTheDocument();
  });

  it("shows organizer when available", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByText("Organizador: Coordenador")).toBeInTheDocument();
  });

  it("shows attendees when available", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByText("Participantes: Fulano, Cicrano")).toBeInTheDocument();
  });

  it("has role=list and role=listitem for accessibility", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    expect(screen.getByRole("list", { name: "Lista de eventos" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem").length).toBe(events.length);
  });

  it("is focusable via tabIndex", () => {
    render(
      <CalendarListView
        events={events}
        categories={categories}
        onEventClick={onEventClick}
      />,
    );
    const items = screen.getAllByRole("listitem");
    items.forEach((item) => {
      expect(item).toHaveAttribute("tabIndex", "0");
    });
  });
});

function firstElement(el: Element): string {
  return el.textContent ?? "";
}
