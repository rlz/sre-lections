import type { Lecture } from '../types'
import { Lecture16ResilienceNotes } from './16-notes'
import { slides } from './slides'

export const lecture16Resilience: Lecture = {
    id: 'resilience',
    number: 16,
    title: 'Защита от сбоев',
    summary: 'Инженерные и процессные меры защиты от основных классов рисков.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture16ResilienceNotes,
    slides
}
