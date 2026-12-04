<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { computed } from 'vue'
import { formatProjectDueDate, projectProgress, ProjectStatus, projectStatusLabels, type Project } from '../project'

const props = defineProps<Project>()
const emit = defineEmits<{ open: [id: Project['id']] }>()

const progressValue = computed(() => projectProgress(props.progress))
</script>

<template>
  <tr class="project-row border-t border-ragnar-border">
    <th scope="row" role="rowheader" class="project-name text-left font-normal">
      <span class="block text-base font-semibold text-ragnar-text xl:text-lg">{{ name }}</span>
      <span v-if="description" class="mt-1 block text-sm text-ragnar-muted">{{ description }}</span>
    </th>

    <td role="cell" class="project-status">
      <span
        class="inline-block rounded-md px-2.5 py-1 text-sm font-medium whitespace-nowrap"
        :class="status === ProjectStatus.InReview
          ? 'bg-ragnar-accent/12 text-ragnar-accent'
          : 'bg-ragnar-primary/18 text-violet-300'"
      >
        {{ projectStatusLabels[status] }}
      </span>
    </td>

    <td role="cell" class="project-progress">
      <div class="flex items-center justify-between gap-2 text-sm">
        <span class="text-ragnar-muted">Avancement</span>
        <span class="font-medium tabular-nums">{{ progressValue }} %</span>
      </div>
      <progress
        :aria-label="`Avancement de ${name}`"
        class="mt-2 block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-ragnar-border"
        :value="progressValue"
        max="100"
      />
    </td>

    <td role="cell" class="project-deadline text-sm text-ragnar-muted">
      <span class="deadline-label">Échéance</span>
      <time v-if="dueDate" :datetime="dueDate">{{ formatProjectDueDate(dueDate) }}</time>
      <span v-else>Aucune échéance</span>
    </td>

    <td role="cell" class="project-action">
      <button
        type="button"
        :aria-label="`Ouvrir ${name}`"
        class="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-ragnar-border bg-ragnar-panel px-3.5 text-sm font-medium hover:border-ragnar-primary"
        @click="emit('open', id)"
      >
        Ouvrir <ArrowRight :size="15" aria-hidden="true" />
      </button>
    </td>
  </tr>
</template>

<style scoped>
.project-row > * {
  padding-block: 1.3rem;
  padding-inline-end: 1rem;
  overflow-wrap: anywhere;
}

.project-row > :last-child {
  padding-inline-end: 0;
}

.deadline-label {
  display: none;
}

progress::-webkit-progress-bar {
  background-color: var(--color-ragnar-border);
}

progress::-webkit-progress-value {
  border-radius: 9999px;
  background-color: var(--color-ragnar-primary);
}

progress::-moz-progress-bar {
  border-radius: 9999px;
  background-color: var(--color-ragnar-primary);
}

@container projects (width < 43rem) {
  .project-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.9rem 0.75rem;
    padding-block: 1.1rem;
  }

  .project-row > * {
    padding: 0;
  }

  .project-progress {
    grid-column: 1 / -1;
  }

  .deadline-label {
    display: block;
    font-size: 0.75rem;
  }

  .project-status,
  .project-action {
    justify-self: end;
  }
}
</style>
