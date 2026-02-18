<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTicketsStore } from '@/stores/tickets'
import type { Ticket, TicketStatus } from '@/types/tickets'
import Priority from "../components/ui/Priority.vue";

const route = useRoute()
const router = useRouter()
const store = useTicketsStore()
const isUpdating = ref(false)
const pendingStatus = ref<TicketStatus | null>(null)

onMounted(async () => {
  const ticketId = route.params.id as string
  if (ticketId) {
    await store.fetchById(ticketId)
  }
})

const ticket = computed<Ticket | null>(() => store.ticket)
const isLoading = computed(() => store.isLoading)
const error = computed(() => store.error)

const statuses: Array<{ value: TicketStatus; label: string }> = [
  { value: 'open', label: 'status.open' },
  { value: 'in_progress', label: 'status.in_progress' },
  { value: 'closed', label: 'status.closed' }
]

const hasStatusChanged = computed(() =>
  ticket.value && pendingStatus.value !== null && pendingStatus.value !== ticket.value.status
)

const handleStatusChange = (newStatus: TicketStatus) => {
  pendingStatus.value = newStatus
}

const handleSaveStatus = async () => {
  if (!ticket.value || !pendingStatus.value || !hasStatusChanged.value) return

  isUpdating.value = true
  try {
    await store.updateTicketStatus(ticket.value.id, pendingStatus.value)
    pendingStatus.value = null
  } finally {
    isUpdating.value = false
  }
}

const handleCancel = () => {
  pendingStatus.value = null
}

const goToHomeView = () => {
  router.push({ name: 'home' })
}
</script>

<template>
  <main class="page">

    <section class="state">
      <button
        class="btn btn-back"
        @click="goToHomeView"
      >
        {{ $t('app.back') }}
      </button>
    </section>

    <header class="page-header">
      <h1 class="page-title">{{ $t('app.ticket', { name: ticket?.customerName }) }}</h1>
    </header>

    <section v-if="isLoading" class="state">
      <p>{{ $t('app.loading') }}</p>
    </section>

    <section v-else-if="error" class="state state-error">
      <p>{{ $t('app.error') }}: {{ error }}</p>
    </section>

    <section v-else-if="ticket" class="card ticket-detail">
      <div class="ticket-detail-header">
        <h2 class="ticket-detail-title">{{ ticket.subject }}</h2>
        <p class="ticket-detail-customer">{{ ticket.customerName }}</p>
      </div>

      <div class="ticket-detail-body">
        <div class="ticket-detail-row">
          <span class="ticket-detail-label">{{ $t('ticket.priority') }}:</span>
          <span class="ticket-detail-value">{{ $t(`priority.${ticket.priority}`) }}</span>
          <Priority :priority="ticket.priority"/>
        </div>

        <div class="ticket-detail-row">
          <span class="ticket-detail-label">{{ $t('ticket.status') }}:</span>
          <div class="status-container">
            <select
              :value="pendingStatus ?? ticket.status"
              :disabled="isUpdating"
              class="status-select"
              @change="handleStatusChange($event.target.value as TicketStatus)"
            >
              <option v-for="status in statuses" :key="status.value" :value="status.value">
                {{ $t(status.label) }}
              </option>
            </select>
            <div v-if="hasStatusChanged" class="status-actions">
              <button
                :disabled="isUpdating"
                class="btn btn-primary"
                @click="handleSaveStatus"
              >
                {{ isUpdating ? $t('app.saving') : $t('app.save') }}
              </button>
              <button
                :disabled="isUpdating"
                class="btn btn-secondary"
                @click="handleCancel"
              >
                {{ $t('app.cancel') }}
              </button>
            </div>
          </div>
        </div>

        <div class="ticket-detail-row">
          <span class="ticket-detail-label">{{ $t('ticket.createdAt') }}:</span>
          <span class="ticket-detail-value">{{ new Date(ticket.createdAt).toLocaleString() }}</span>
        </div>

        <div class="ticket-detail-description">
          <span class="ticket-detail-label">{{ $t('ticket.description') }}:</span>
          <p>{{ ticket.description }}</p>
        </div>
      </div>
    </section>

    <section v-else class="state">
      <p>{{ $t('app.notFound') }}</p>
    </section>
  </main>
</template>

<style scoped lang="scss">
@use '@/styles/colors' as *;

.state {
  padding: $space-12 0;

  &-error {
    color: $danger;
  }
}

.ticket-detail {
  max-width: 800px;

  &-header {
    margin-bottom: $space-24;
    border-bottom: 1px solid $secondary;
    padding-bottom: $space-16;
  }

  &-title {
    font-size: $main-font-size;
    font-weight: $font-weight-bold;
    margin: 0 0 8px 0;
  }

  &-customer {
    font-size: $secondary-font-size;
    color: $label;
    margin: 0;
  }

  &-body {
    display: flex;
    flex-direction: column;
    gap: $space-16;
  }

  &-row {
    display: flex;
    gap: $space-12;
    align-items: flex-start;
  }

  &-label {
    font-weight: $font-weight-semibold;
    color: $label;
    min-width: 120px;
  }

  &-value {
    color: $ticket-value;
  }

  &-description {
    margin-top: $space-16;
    padding-top: $space-16;
    border-top: 1px solid $secondary;

    p {
      margin: 8px 0 0 0;
      line-height: 1.6;
      color: $ticket-description;
    }
  }
}

.status-container {
  display: flex;
  align-items: center;
  gap: $space-8;
}

.status-select {
  padding: $space-6 $space-10;
  border: 1px solid $secondary;
  border-radius: $main-border-radius;
  font-size: $secondary-font-size;
  font-family: inherit;
  background-color: $default;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    border-color: $input-focus;
    box-shadow: $input-focus-shadow;
  }

  &:focus {
    outline: none;
    border-color: $input-focus;
    box-shadow: $input-focus-shadow;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.status-actions {
  display: flex;
  gap: $space-8;
}

.btn {
  padding: $space-6 $space-12;
  border: none;
  border-radius: $main-border-radius;
  font-size: $secondary-font-size;
  font-weight: $font-weight-regular;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &-primary {
    background-color: $save;
    color: $default;

    &:hover:not(:disabled) {
      background-color: $save-hover;
    }

    &:active:not(:disabled) {
      background-color: $save-active;
    }
  }

  &-secondary {
    background-color: $label;
    color: $default;

    &:hover:not(:disabled) {
      background-color: $ticket-description;
    }

    &:active:not(:disabled) {
      background-color: $label-active;
    }
  }

  &-back {
    background-color: $primary;
    color: $default;

    &:hover:not(:disabled) {
      background-color: $primary-hover;
    }

    &:active:not(:disabled) {
      background-color: $primary-active;
    }
  }
}

@media (max-width: 600px) {
  .ticket-detail {
    &-title {
      font-size: 20px;
    }

    &-row {
      flex-direction: column;
      gap: 4px;
    }

    &-label {
      min-width: auto;
    }
  }

  .status-container {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

  .status-select {
    width: 100%;
  }

  .status-actions {
    width: 100%;
    gap: $space-8;
  }

  .btn {
    flex: 1;
  }
}
</style>
