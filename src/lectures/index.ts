import { lecture01ReliabilityBasics } from './01-reliability-basics/01-reliability-basics'
import { lecture02FailuresAndReliabilityPrinciples } from './02-failures-and-reliability-principles/02-failures-and-reliability-principles'
import { lecture03DistributedSystems } from './03-distributed-systems/03-distributed-systems'
import { lecture04ReliableArchitecture } from './04-reliable-architecture/04-reliable-architecture'
import { lecture05MicroservicesAndOperations } from './05-microservices-and-operations/05-microservices-and-operations'
import { lecture06DistributedTransactions } from './06-distributed-transactions/06-distributed-transactions'
import { lecture07DataStorage } from './07-data-storage/07-data-storage'
import { lecture08Replication } from './08-replication/08-replication'
import { lecture09Partitioning } from './09-partitioning/09-partitioning'
import { lecture10Monitoring } from './10-monitoring/10-monitoring'
import { lecture11FailureDetection } from './11-failure-detection/11-failure-detection'
import { lecture12Alerting } from './12-alerting/12-alerting'
import { lecture13ServiceLevels } from './13-service-levels/13-service-levels'
import { lecture14FailureCausesAndTriggers } from './14-failure-causes-and-triggers/14-failure-causes-and-triggers'
import { lecture15IncidentResponseAndPostmortems } from './15-incident-response-and-postmortems/15-incident-response-and-postmortems'
import { lecture16Resilience } from './16-resilience/16-resilience'
import { lecture17TeamProcesses } from './17-team-processes/17-team-processes'
import { lecture18DisasterRecoveryAndBusinessContinuity } from './18-disaster-recovery-and-business-continuity/18-disaster-recovery-and-business-continuity'
import { lecture19ClientApplications } from './19-client-applications/19-client-applications'
import type { Lecture } from './types'

export type { Lecture } from './types'

export const lectures: ReadonlyArray<Lecture> = [
    lecture01ReliabilityBasics,
    lecture02FailuresAndReliabilityPrinciples,
    lecture03DistributedSystems,
    lecture04ReliableArchitecture,
    lecture05MicroservicesAndOperations,
    lecture06DistributedTransactions,
    lecture07DataStorage,
    lecture08Replication,
    lecture09Partitioning,
    lecture10Monitoring,
    lecture11FailureDetection,
    lecture12Alerting,
    lecture13ServiceLevels,
    lecture14FailureCausesAndTriggers,
    lecture15IncidentResponseAndPostmortems,
    lecture16Resilience,
    lecture17TeamProcesses,
    lecture18DisasterRecoveryAndBusinessContinuity,
    lecture19ClientApplications
]

export function findLecture(id: string | undefined) {
    return lectures.find((lecture) => lecture.id === id)
}
