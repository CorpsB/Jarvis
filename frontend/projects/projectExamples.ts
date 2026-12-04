import { ProjectStatus, type Project } from './project'

export const projectExamples: readonly Project[] = [
  {
    id: '1f427cd1-0f3e-43cc-bd0b-47ba80cd403f',
    name: 'Refonte du site web',
    description: 'Design & expérience',
    status: ProjectStatus.Active,
    progress: 68,
    dueDate: '2026-12-11',
  },
  {
    id: '97065054-1247-499a-9ad3-280374a184c3',
    name: 'Lancement produit',
    description: 'Marketing & stratégie',
    status: ProjectStatus.InReview,
    progress: 92,
    dueDate: '2026-12-08',
  },
  {
    id: '4594a1ee-852e-47f0-8038-fb892cc05ad2',
    name: 'Portail client',
    description: 'Produit & développement',
    status: ProjectStatus.Active,
    progress: 35,
    dueDate: '2026-12-18',
  },
]
