import type { Lecture } from '../types'
import { Lecture17TeamProcessesNotes } from './17-notes'
import { slides } from './slides'

export const lecture17TeamProcesses: Lecture = {
    id: 'team-processes',
    number: 17,
    title: 'Процессы в команде',
    summary: 'Дежурства, документация, обучение и регулярная работа с инцидентами.',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture17TeamProcessesNotes,
    slides
}
