import type { Lecture } from '../types'
import { Lecture12AlertingNotes } from './12-notes'
import { slides } from './slides'

export const lecture12Alerting: Lecture = {
    id: 'alerting',
    number: 12,
    title: 'Алертирование',
    summary: 'Пейджи, эскалации, дежурства и работа с несрочными сигналами.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture12AlertingNotes,
    slides
}
