import type { Lecture } from '../types'
import { Lecture15IncidentResponseAndPostmortemsNotes } from './15-notes'
import { slides } from './slides'

export const lecture15IncidentResponseAndPostmortems: Lecture = {
    id: 'incident-response-and-postmortems',
    number: 15,
    title: 'Устранение сбоев и постмортемы',
    summary: 'Поиск эпицентра, стратегии восстановления и разбор инцидентов.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture15IncidentResponseAndPostmortemsNotes,
    slides
}
