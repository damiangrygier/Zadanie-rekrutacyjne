<script setup lang="ts">
import type { TicketStatus } from "@/types/tickets.ts";

interface PillProps {
  text: string
  type: TicketStatus
}
defineProps<PillProps>()
</script>
<template>
  <span class="pill" :class="[
    type === 'open' ? 'open' : '',
    type === 'in_progress' ? 'in_progress' : '',
    type === 'closed' ? 'closed' : ''
  ]">
    {{ text }}
  </span>
</template>

<style lang="scss" scoped>
.pill {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: $font-weight-regular;
  color: $default;
  background-color: $secondary;

  &.open {
    background-color: $success;
  }

  &.in_progress {
    background-color: $primary;
  }

  &.closed {
    background-color: $danger;
  }
}
</style>