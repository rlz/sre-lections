import type { Lecture } from '../types'
import { Lecture18ClientApplicationsNotes } from './18-notes'
import { slides } from './slides'

export const lecture18ClientApplications: Lecture = {
    id: 'client-applications',
    number: 18,
    title: 'Надёжность клиентских приложений',
    summary: 'Особенности мобильных и десктопных клиентов, совместимость и деградация.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture18ClientApplicationsNotes,
    slides
}
