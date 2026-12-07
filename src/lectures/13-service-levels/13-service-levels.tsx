import type { Lecture } from '../types'
import { Lecture13ServiceLevelsNotes } from './13-notes'
import { slides } from './slides'

export const lecture13ServiceLevels: Lecture = {
    id: 'service-levels',
    number: 13,
    title: 'SLI, SLO и SLA',
    summary: 'Как определить ожидаемую надёжность и измерять успешность сервиса.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture13ServiceLevelsNotes,
    slides
}
