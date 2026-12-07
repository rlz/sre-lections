import type { Lecture } from '../types'
import { Lecture14FailureCausesAndTriggersNotes } from './14-notes'
import { slides } from './slides'

export const lecture14FailureCausesAndTriggers: Lecture = {
    id: 'failure-causes-and-triggers',
    number: 14,
    title: 'Причины и триггеры сбоев',
    summary: 'Как различать причины и триггеры и системно разбирать инциденты.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture14FailureCausesAndTriggersNotes,
    slides
}
