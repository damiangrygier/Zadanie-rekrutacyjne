import { defineStore } from 'pinia'
import type { Ticket, TicketPriority, TicketStatus } from '@/types/tickets'
import {TicketsRepository} from "../services/tickets.ts";
import { ref, computed } from 'vue'

export const useTicketsStore = defineStore('Tickets', () =>{
    const tickets = ref<Ticket[]>([])
    const ticket = ref<Ticket | null>(null)
    const isLoading = ref<boolean>(false)
    const error = ref<string | null>(null)

    const filterPriority = ref<TicketPriority | null>(null)
    const filterStatus = ref<TicketStatus | null>(null)
    const filterSearchText = ref<string>('')

    const fetchAll = async (): Promise<void>  => {
            tickets.value = []
            isLoading.value = true
            error.value = null
            try {
                tickets.value = await TicketsRepository.getTickets()
            } catch (e: unknown) {
                error.value = e
            } finally {
                isLoading.value = false
            }
        }

    const fetchById = async (id: string): Promise<void> => {
        ticket.value = null
        isLoading.value = true
        error.value = null
        try {
            ticket.value = await TicketsRepository.getTicket(Number(id))
        } catch (e: unknown) {
            error.value = e
        } finally {
            isLoading.value = false
        }
    }

    const updateTicketStatus = async (id: number, status: TicketStatus): Promise<void> => {
        isLoading.value = true
        error.value = null
        try {
            const updatedTicket = await TicketsRepository.updateTicketStatus(id, status)
            ticket.value = updatedTicket
            const index = tickets.value.findIndex(t => t.id === id)
            if (index !== -1) {
                tickets.value[index] = updatedTicket
            }
        } catch (e: unknown) {
            error.value = e
        } finally {
            isLoading.value = false
        }
    }

    const filteredTickets = computed<Ticket[]>(() => {
        return tickets.value.filter(ticket => {
            if (filterPriority.value && ticket.priority !== filterPriority.value) {
                return false
            }

            if (filterStatus.value && ticket.status !== filterStatus.value) {
                return false
            }

            if (filterSearchText.value) {
                const searchLower = filterSearchText.value.toLowerCase()
                const matchesSearch =
                    ticket.subject.toLowerCase().includes(searchLower) ||
                    ticket.description.toLowerCase().includes(searchLower) ||
                    ticket.customerName.toLowerCase().includes(searchLower)
                if (!matchesSearch) {
                    return false
                }
            }

            return true
        })
    })

    const setFilterPriority = (priority: TicketPriority | null) => {
        filterPriority.value = priority
    }

    const setFilterStatus = (status: TicketStatus | null) => {
        filterStatus.value = status
    }

    const setFilterSearchText = (text: string) => {
        filterSearchText.value = text
    }

    const clearFilters = () => {
        filterPriority.value = null
        filterStatus.value = null
        filterSearchText.value = ''
    }

    return {
        tickets,
        ticket,
        isLoading,
        error,
        filteredTickets,
        filterPriority,
        filterStatus,
        filterSearchText,
        fetchAll,
        fetchById,
        updateTicketStatus,
        setFilterPriority,
        setFilterStatus,
        setFilterSearchText,
        clearFilters
    }
})