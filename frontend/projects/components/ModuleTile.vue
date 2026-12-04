<script setup lang="ts">
import { moduleIcons, type ModuleIconName } from './moduleIcons'

defineProps<{
  iconName: ModuleIconName
  moduleName: string
  href?: string
  active?: boolean
}>()
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :disabled="href ? undefined : true"
    :aria-current="active ? 'page' : undefined"
    :title="href ? undefined : 'Module à venir'"
    class="flex h-full min-h-17 w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border px-1 py-3 text-center text-xs lg:aspect-square lg:h-auto lg:gap-3 lg:rounded-2xl xl:text-sm"
    :class="active
      ? 'border-ragnar-primary bg-ragnar-primary text-ragnar-background'
      : 'border-ragnar-border bg-ragnar-card/60 text-ragnar-muted disabled:cursor-default'"
  >
    <component
      :is="moduleIcons[iconName]"
      aria-hidden="true"
      class="size-5 shrink-0 lg:size-7"
      :class="active ? 'text-current' : 'text-ragnar-accent'"
    />
    <span class="max-w-full wrap-anywhere">{{ moduleName }}</span>
  </component>
</template>
