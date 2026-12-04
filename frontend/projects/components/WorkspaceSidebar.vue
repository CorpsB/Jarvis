<script setup lang="ts">
import { LayoutGrid } from '@lucide/vue'
import ModuleTile from './ModuleTile.vue'
import type { ModuleIconName } from './moduleIcons'

const modules: readonly { name: string; iconName: ModuleIconName; href?: string }[] = [
  { name: 'Projets', iconName: 'Folder', href: '#projets' },
  { name: 'Chatbot', iconName: 'MessageCircle' },
  { name: 'Actualités', iconName: 'Newspaper' },
  { name: 'Informations', iconName: 'Info' },
  { name: 'Calendrier', iconName: 'CalendarDays' },
  { name: 'Automatisations', iconName: 'Zap' },
]
</script>

<template>
  <aside class="border-b border-ragnar-border bg-ragnar-card/55 px-4 py-5 sm:px-6 lg:border-r lg:border-b-0 lg:px-[clamp(1.25rem,1.6vw,2rem)] lg:py-9">
    <a href="#projets" class="inline-flex items-center gap-2.5 rounded-md text-2xl font-bold sm:text-3xl">
      <span class="grid size-9 place-items-center rounded-xl bg-ragnar-primary text-ragnar-background lg:size-10">
        <LayoutGrid :size="21" aria-hidden="true" />
      </span>
      Ragnar
    </a>

    <nav aria-labelledby="workspace-menu-heading" class="mt-5 lg:mt-9">
      <h2 id="workspace-menu-heading" class="mb-3 text-xs font-semibold text-ragnar-muted uppercase">
        Espace de travail
      </h2>

      <ul class="grid auto-rows-fr grid-cols-3 gap-2 sm:grid-cols-6 md:gap-3 lg:grid-cols-2">
        <li v-for="module in modules" :key="module.name" class="grid min-w-0">
          <ModuleTile
            :module-name="module.name"
            :icon-name="module.iconName"
            :href="module.href"
            :active="Boolean(module.href)"
          />
        </li>
      </ul>
    </nav>
  </aside>
</template>
