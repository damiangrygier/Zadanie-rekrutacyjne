<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTicketsStore } from '@/stores/tickets'
import type { Ticket } from '@/types/tickets'
import Pill from "../components/ui/Pill.vue";
import Priority from "../components/ui/Priority.vue";
import MobileTable from "./MobileTable.vue";
import FilterBar from "./FilterBar.vue";

const store = useTicketsStore()
const router = useRouter()
const isMobile = ref(false)

const navigateToTicket = (ticketId: number) => {
  router.push({ name: 'ticket', params: { id: ticketId } })
}

onMounted(async () => {
  await store.fetchAll()
  checkMobileView()
  window.addEventListener('resize', checkMobileView)
})

const checkMobileView = () => {
  isMobile.value = window.innerWidth < 767
}

const tickets = computed<Ticket[]>(() => store.filteredTickets)
</script>

<template>
  <div class="page">
    <FilterBar />
    <section v-if="store.isLoading" class="state">
      <p>{{ $t('app.loading') }}</p>
    </section>

    <section v-else-if="store.error" class="state state-error">
      <p>{{ $t('app.error') }}: {{ store.error }}</p>
    </section>

    <section v-else class="card">
      <!-- Desktop Table -->
      <div class="desktop-view" v-if="!isMobile">
        <table class="table">
          <thead>
          <tr>
            <th>{{ $t('ticket.customer') }}</th>
            <th>{{ $t('ticket.subject') }}</th>
            <th>{{ $t('ticket.priority') }}</th>
            <th>{{ $t('ticket.status') }}</th>
            <th>{{ $t('ticket.createdAt') }}</th>
          </tr>
          </thead>

          <tbody>
          <tr
            v-for="ticket in tickets"
            :key="ticket.id"
            class="table-row"
            @click="navigateToTicket(ticket.id)"
          >
            <td>{{ ticket.customerName }}</td>
            <td>{{ ticket.subject }}</td>
            <td><Priority :text="$t(`priority.${ticket.priority}`)" :priority="ticket.priority"/></td>
            <td><Pill :text="$t(`status.${ticket.status}`)" :type="ticket.status" /></td>
            <td>{{ new Date(ticket.createdAt).toLocaleString() }}</td>
          </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile Table -->
      <div class="mobile-view" v-else>
        <MobileTable />
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.desktop-view {
  display: block;
}

.mobile-view {
  display: none;
}

@media (max-width: 766px) {
  .desktop-view {
    display: none;
  }

  .mobile-view {
    display: block;
  }
}

.table {
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    text-align: left;
    padding: $space-10 $space-8;
    border-bottom: 1px solid $light;
    vertical-align: middle;
  }

  th {
    font-weight: $font-weight-semibold;
  }
}

.table-row {
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: $table-hover;
  }

  &:active {
    background-color: $table-active;
  }
}

.state {
  padding: $space-12 0;

  &-error {
    color: $danger;
  }
}
</style>