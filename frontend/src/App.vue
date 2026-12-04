<script setup lang="ts">
import ProjectsPage from '../projects/ProjectsPage.vue'
import WorkspaceSidebar from '../projects/components/WorkspaceSidebar.vue'
</script>

<template>
  <div class="grid min-h-dvh lg:grid-cols-[clamp(16rem,17vw,21.5rem)_minmax(0,1fr)]">
    <WorkspaceSidebar />
    <ProjectsPage />
  </div>
</template>
