<script setup lang="ts">
import type { TicketPriority } from "@/types/tickets.ts";
import { ChevronsUp, ChevronDown, ChevronsRight } from 'lucide-vue-next';

interface PriorityProps {
  text: string
  priority: TicketPriority
}
defineProps<PriorityProps>()


</script>
<template>
  <span :title="text">
    <ChevronsUp v-if="priority === 'high'" class="hight" />
    <ChevronDown v-else-if="priority === 'low'" class="low" />
    <ChevronsRight v-else class="medium" />
  </span>
</template>

<style lang="scss" scoped>
.hight {
  color: $danger;
}
.low {
  color: $success;
}
.medium {
  color: $primary;
}
</style>