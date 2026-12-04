<script setup lang="ts">
import type { Project } from '../project'
import ProjectRow from './ProjectRow.vue'

defineProps<{ projects: readonly Project[] }>()
const emit = defineEmits<{ open: [id: Project['id']] }>()
</script>

<template>
  <div class="projects-table rounded-2xl border border-ragnar-border bg-ragnar-card px-4 lg:px-6 xl:px-7">
    <table v-if="projects.length" aria-labelledby="projects-title" role="table" class="w-full table-fixed border-collapse text-left">
      <colgroup class="project-columns">
        <col class="w-[35%]" />
        <col class="w-[14%]" />
        <col class="w-[19%]" />
        <col class="w-[14%]" />
        <col />
      </colgroup>

      <thead class="project-head text-xs font-semibold text-ragnar-muted uppercase" role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">Nom du projet</th>
          <th scope="col" role="columnheader">Statut</th>
          <th scope="col" role="columnheader">Progression</th>
          <th scope="col" role="columnheader">Échéance</th>
          <th scope="col" role="columnheader"><span class="sr-only">Actions</span></th>
        </tr>
      </thead>

      <tbody role="rowgroup">
        <ProjectRow
          v-for="project in projects"
          :key="project.id"
          v-bind="project"
          role="row"
          @open="emit('open', $event)"
        />
      </tbody>
    </table>

    <p v-else class="py-10 text-center text-sm text-ragnar-muted" role="status">
      Aucun projet trouvé.
    </p>
  </div>
</template>

<style scoped>
.projects-table {
  container: projects / inline-size;
}

.project-head th {
  padding-block: clamp(1.75rem, 4.7vw, 4.6rem) 1.2rem;
  padding-inline-end: 1rem;
}

@container projects (width < 43rem) {
  table,
  tbody {
    display: block;
  }

  .project-columns {
    display: none;
  }

  .project-head {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  tbody :deep(tr:first-child) {
    border-top: 0;
  }
}
</style>
