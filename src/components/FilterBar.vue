<script setup lang="ts">
import { computed } from 'vue'
import { useTicketsStore } from '@/stores/tickets'
import type { TicketPriority, TicketStatus } from '@/types/tickets'

const store = useTicketsStore()

const priorities: Array<{ value: TicketPriority; label: string }> = [
  { value: 'low', label: 'priority.low' },
  { value: 'medium', label: 'priority.medium' },
  { value: 'high', label: 'priority.high' }
]

const statuses: Array<{ value: TicketStatus; label: string }> = [
  { value: 'open', label: 'status.open' },
  { value: 'in_progress', label: 'status.in_progress' },
  { value: 'closed', label: 'status.closed' }
]

const selectedPriority = computed({
  get: () => store.filterPriority,
  set: (value) => store.setFilterPriority(value)
})

const selectedStatus = computed({
  get: () => store.filterStatus,
  set: (value) => store.setFilterStatus(value)
})

const searchText = computed({
  get: () => store.filterSearchText,
  set: (value) => store.setFilterSearchText(value)
})

const hasActiveFilters = computed(() =>
  selectedPriority.value !== null ||
  selectedStatus.value !== null ||
  searchText.value !== ''
)
</script>

<template>
  <div class="filter-bar">
    <div class="filter-group">
      <label class="filter-label">{{ $t('ticket.priority') }}</label>
      <select v-model="selectedPriority" class="filter-select">
        <option :value="null">{{ $t('app.all') }}</option>
        <option v-for="priority in priorities" :key="priority.value" :value="priority.value">
          {{ $t(priority.label) }}
        </option>
      </select>
    </div>

    <div class="filter-group">
      <label class="filter-label">{{ $t('ticket.status') }}</label>
      <select v-model="selectedStatus" class="filter-select">
        <option :value="null">{{ $t('app.all') }}</option>
        <option v-for="status in statuses" :key="status.value" :value="status.value">
          {{ $t(status.label) }}
        </option>
      </select>
    </div>

    <div class="filter-group filter-search">
      <input
        v-model="searchText"
        type="text"
        class="filter-input"
        :placeholder="$t('app.search')"
      />
    </div>

    <button
      v-if="hasActiveFilters"
      class="filter-button"
      @click="store.clearFilters"
    >
      {{ $t('app.clearFilters') }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: $space-12;
  margin-bottom: $space-16;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: $space-6;

  &.filter-search {
    flex: 1;
    min-width: 200px;
  }
}

.filter-label {
  font-size: $small-font-size;
  font-weight: $font-weight-semibold;
  color: $label;
  text-transform: uppercase;
}

.filter-select,
.filter-input {
  min-height: 20px;
  padding: $space-8 $space-12;
  border: 1px solid $secondary;
  border-radius: $main-border-radius;
  font-size: $secondary-font-size;
  font-family: inherit;
  background-color: $default;

  &:focus {
    outline: none;
    border-color: $input-focus;
    box-shadow: $input-focus-shadow;
  }
}

.filter-button {
  padding: $space-8 $space-16;
  margin-bottom: 3px;
  background-color: $filter-button;
  color: $default;
  border: none;
  border-radius: $main-border-radius;
  font-size: $secondary-font-size;
  font-weight: $font-weight-regular;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: $filter-button-hover;
  }

  &:active {
    background-color: $filter-button-active;
  }
}

@media (max-width: 768px) {
  .filter-bar {
    flex-direction: column;
  }

  .filter-group.filter-search {
    flex: none;
    width: 100%;
  }

  .filter-select,
  .filter-input {
    width: 100%;
  }
}
</style>

