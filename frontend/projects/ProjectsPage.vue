<script setup lang="ts">
import { Bell, Search, X } from '@lucide/vue'
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import ProjectsTable from './components/ProjectsTable.vue'
import { formatProjectDueDate, projectProgress, projectStatusLabels, type Project } from './project'
import { projectExamples } from './projectExamples'

const query = ref('')
const searchInput = ref<HTMLInputElement | null>(null)
const projectDialog = ref<HTMLDialogElement | null>(null)
const selectedProject = ref<Project | null>(null)

const filteredProjects = computed(() => {
  const search = query.value.trim().toLocaleLowerCase('fr')
  if (!search) return projectExamples

  return projectExamples.filter(({ name, description, status }) =>
    [name, description, projectStatusLabels[status]].some(value =>
      value?.toLocaleLowerCase('fr').includes(search),
    ),
  )
})

function focusSearch(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !projectDialog.value?.open) {
    event.preventDefault()
    searchInput.value?.focus()
  }
}

async function openProject(id: Project['id']) {
  const project = projectExamples.find(project => project.id === id)
  if (!project || !projectDialog.value) return

  selectedProject.value = project
  await nextTick()
  projectDialog.value?.showModal()
}

onMounted(() => window.addEventListener('keydown', focusSearch))
onUnmounted(() => window.removeEventListener('keydown', focusSearch))
</script>

<template>
  <main id="projets" class="min-w-0 px-4 pt-5 pb-10 sm:px-6 lg:px-[clamp(1.75rem,2.4vw,3rem)] lg:pt-7">
    <div class="flex items-center justify-end gap-2 sm:gap-3">
      <label class="flex min-h-11 w-full max-w-72 items-center gap-2 rounded-xl border border-ragnar-border bg-ragnar-card px-3 text-ragnar-muted">
        <Search :size="18" aria-hidden="true" class="shrink-0" />
        <input
          ref="searchInput"
          v-model="query"
          type="search"
          placeholder="Rechercher…"
          aria-label="Rechercher un projet"
          aria-keyshortcuts="Control+k Meta+k"
          class="min-w-0 flex-1 rounded-sm bg-transparent text-sm text-ragnar-text placeholder:text-ragnar-muted"
        />
        <kbd aria-hidden="true" class="hidden shrink-0 text-xs sm:inline">⌘ K</kbd>
      </label>

      <details class="relative shrink-0">
        <summary
          aria-label="Notifications"
          class="grid size-11 cursor-pointer list-none place-items-center rounded-xl text-ragnar-muted hover:bg-ragnar-card hover:text-ragnar-text [&::-webkit-details-marker]:hidden"
        >
          <Bell :size="20" aria-hidden="true" />
        </summary>
        <p class="absolute top-full right-0 z-10 mt-2 w-52 rounded-xl border border-ragnar-border bg-ragnar-panel p-3 text-sm text-ragnar-muted">
          Aucune notification.
        </p>
      </details>
    </div>

    <h1 id="projects-title" class="mt-6 mb-5 text-3xl font-semibold tracking-tight lg:mt-8 lg:mb-8 xl:text-4xl">
      Projets en cours
    </h1>
    <ProjectsTable :projects="filteredProjects" @open="openProject" />

    <dialog
      ref="projectDialog"
      aria-labelledby="project-dialog-title"
      class="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-ragnar-border bg-ragnar-card p-5 text-ragnar-text backdrop:bg-ragnar-background/75 sm:p-6"
      @close="selectedProject = null"
    >
      <div class="flex items-start justify-between gap-3">
        <h2 id="project-dialog-title" class="text-xl font-semibold">{{ selectedProject?.name }}</h2>
        <form method="dialog">
          <button type="submit" autofocus aria-label="Fermer" class="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-ragnar-panel">
            <X :size="20" aria-hidden="true" />
          </button>
        </form>
      </div>

      <template v-if="selectedProject">
        <p v-if="selectedProject.description" class="mb-4 text-ragnar-muted">{{ selectedProject.description }}</p>
        <dl class="mt-4 grid grid-cols-2 gap-3 text-sm">
          <dt class="text-ragnar-muted">Statut</dt>
          <dd>{{ projectStatusLabels[selectedProject.status] }}</dd>
          <dt class="text-ragnar-muted">Progression</dt>
          <dd>{{ projectProgress(selectedProject.progress) }} %</dd>
          <dt class="text-ragnar-muted">Échéance</dt>
          <dd>
            <time v-if="selectedProject.dueDate" :datetime="selectedProject.dueDate">
              {{ formatProjectDueDate(selectedProject.dueDate) }}
            </time>
            <span v-else>Aucune échéance</span>
          </dd>
        </dl>
      </template>
    </dialog>
  </main>
</template>
