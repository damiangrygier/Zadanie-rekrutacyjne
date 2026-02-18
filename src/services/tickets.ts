import type {Ticket, TicketStatus} from "../types/tickets.ts";

const getTickets = async (): Promise<Ticket[]> => {
    try {
        const res = await fetch('/api/tickets')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return (await res.json()) as Ticket[]
    } catch (e: unknown) {
        throw e instanceof Error ? e.message : 'Unknown error'
    }
}

const getTicket = async (id: number): Promise<Ticket> => {
    try {
        const res = await fetch(`/api/tickets/${id}`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return (await res.json()) as Ticket
    } catch (e: unknown) {
        throw e instanceof Error ? e.message : 'Unknown error'
    }
}

const updateTicketStatus = async (id: number, status: TicketStatus): Promise<Ticket> => {
    try {
        const res = await fetch(`/api/tickets/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return (await res.json()) as Ticket
    } catch (e: unknown) {
        throw e instanceof Error ? e.message : 'Unknown error'
    }
}

export const TicketsRepository = {
    getTickets,
    getTicket,
    updateTicketStatus
}