<script setup lang="ts">
import Table from "@/components/Table.vue";
import { computed } from "vue"
import { useI18n } from "vue-i18n"

const { locale } = useI18n()

const isPL = computed(() => locale.value === "pl")

const toggleLanguage = () => {
  locale.value = isPL.value ? "en" : "pl"
}
</script>

<template>
  <main class="page">
    <header class="page__header">
      <h1 class="page__title">{{ $t('app.title') }}</h1>
      <button type="button" class="lang-btn" @click="toggleLanguage">
        {{ isPL ? "EN" : "PL" }}
      </button>
    </header>
    <Table />
  </main>
</template>