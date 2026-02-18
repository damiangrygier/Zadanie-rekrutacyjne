<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTicketsStore } from '@/stores/tickets'
import type { Ticket } from '@/types/tickets'
import Pill from "./ui/Pill.vue"
import Priority from "./ui/Priority.vue"

const store = useTicketsStore()
const router = useRouter()

const navigateToTicket = (ticketId: number) => {
  router.push({ name: 'ticket', params: { id: ticketId } })
}

const tickets = computed<Ticket[]>(() => store.filteredTickets)
</script>

<template>
  <div class="mobile-table">
    <div
      v-for="ticket in tickets"
      :key="ticket.id"
      class="ticket-card"
      @click="navigateToTicket(ticket.id)"
    >
      <div class="ticket-header">
        <div class="ticket-title">{{ ticket.subject }}</div>
        <div class="ticket-customer">{{ ticket.customerName }}</div>
      </div>

      <div class="ticket-body">
        <div class="ticket-row">
          <span class="ticket-label">{{ $t('ticket.priority') }}:</span>
          <Priority :text="$t(`priority.${ticket.priority}`)" :priority="ticket.priority" />
        </div>

        <div class="ticket-row">
          <span class="ticket-label">{{ $t('ticket.status') }}:</span>
          <Pill :text="$t(`status.${ticket.status}`)" :type="ticket.status" />
        </div>

        <div class="ticket-row">
          <span class="ticket-label">{{ $t('ticket.createdAt') }}:</span>
          <span class="ticket-value">{{ new Date(ticket.createdAt).toLocaleString() }}</span>
        </div>

        <div class="ticket-description">
          {{ ticket.description }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-table {
  display: flex;
  flex-direction: column;
  gap: $space-12;
}

.ticket-card {
  border: 1px solid $light;
  border-radius: $main-border-radius;
  padding: $space-12;
  background-color: $default;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 4px $space-12 rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
}

.ticket-header {
  margin-bottom: $space-12;
  border-bottom: 1px solid $light;
  padding-bottom: $space-8;
}

.ticket-title {
  font-weight: $font-weight-semibold;
  font-size: $secondary-font-size;
  margin-bottom: 4px;
  color: $ticket-value;
}

.ticket-customer {
  font-size: $small-font-size;
  color: $label;
}

.ticket-body {
  display: flex;
  flex-direction: column;
  gap: $space-8;
}

.ticket-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  gap: $space-8;
}

.ticket-label {
  font-weight: $font-weight-regular;
  color: $label;
  min-width: 80px;
}

.ticket-value {
  color: $ticket-value;
}

.ticket-description {
  margin-top: $space-8;
  padding-top: $space-8;
  border-top: 1px solid $light;
  font-size: $small-font-size;
  color: $ticket-description;
  line-height: 1.4;
}
</style>



