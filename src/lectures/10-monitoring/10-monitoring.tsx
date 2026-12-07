import type { Lecture } from '../types'
import { Lecture10MonitoringNotes } from './10-notes'
import { slides } from './slides'

export const lecture10Monitoring: Lecture = {
    id: 'monitoring',
    number: 10,
    title: 'Мониторинг: метрики, логи и трассировка',
    summary: 'Метрики, структурированные логи и распределённая трассировка.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture10MonitoringNotes,
    slides
}
