export enum ProjectStatus {
  Active = 'active',
  InReview = 'in_review',
}

export interface Project {
  id: string
  name: string
  description?: string
  status: ProjectStatus
  progress: number
  dueDate: string | null
}

export const projectStatusLabels = {
  [ProjectStatus.Active]: 'En cours',
  [ProjectStatus.InReview]: 'En revue',
} satisfies Record<ProjectStatus, string>

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatProjectDueDate(date: string): string {
  return dateFormatter.format(new Date(date))
}

export function projectProgress(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)))
}
