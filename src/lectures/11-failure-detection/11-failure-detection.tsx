import type { Lecture } from '../types'
import { Lecture11FailureDetectionNotes } from './11-notes'
import { slides } from './slides'

export const lecture11FailureDetection: Lecture = {
    id: 'failure-detection',
    number: 11,
    title: 'Детектирование сбоев',
    summary: 'Прямые и косвенные сигналы, RED-метрики и учёт сезонности.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture11FailureDetectionNotes,
    slides
}
