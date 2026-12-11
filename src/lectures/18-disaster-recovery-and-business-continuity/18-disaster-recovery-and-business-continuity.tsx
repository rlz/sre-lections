import type { Lecture } from '../types'
import { Lecture18DisasterRecoveryAndBusinessContinuityNotes } from './18-notes'
import { slides } from './slides'

export const lecture18DisasterRecoveryAndBusinessContinuity: Lecture = {
    id: 'disaster-recovery-and-business-continuity',
    number: 18,
    title: 'Восстановление после катастроф и непрерывность бизнеса',
    summary: 'Планы восстановления после катастроф (DRP) и обеспечения непрерывности бизнеса (BCP).',
    duration: '90 минут',
    status: 'available',
    Notes: Lecture18DisasterRecoveryAndBusinessContinuityNotes,
    slides
}
