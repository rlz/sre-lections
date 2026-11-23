import { Lecture08ReplicationSlide01Cover } from './01-cover'
import { Lecture08ReplicationSlide02WhyCopies } from './02-why-copies'
import { Lecture08ReplicationSlide03Backup } from './03-backup'
import { Lecture08ReplicationSlide04Changes } from './04-changes'
import { Lecture08ReplicationSlide05Leader } from './05-leader'
import { Lecture08ReplicationSlide06Synchronous } from './06-synchronous'
import { Lecture08ReplicationSlide07Asynchronous } from './07-asynchronous'
import { Lecture08ReplicationSlide08Confirmations } from './08-confirmations'
import { Lecture08ReplicationSlide09CopyCount } from './09-copy-count'
import { Lecture08ReplicationSlide10TransferChanges } from './10-transfer-changes'
import { Lecture08ReplicationSlide11NewReplica } from './11-new-replica'
import { Lecture08ReplicationSlide12LeaderFailure } from './12-leader-failure'
import { Lecture08ReplicationSlide13TwoLeaders } from './13-two-leaders'
import { Lecture08ReplicationSlide14LastWrites } from './14-last-writes'
import { Lecture08ReplicationSlide15ReplicationLag } from './15-replication-lag'
import { Lecture08ReplicationSlide16EventualConsistency } from './16-eventual-consistency'
import { Lecture08ReplicationSlide17ReadOwnWrites } from './17-read-own-writes'
import { Lecture08ReplicationSlide18MonotonicOperations } from './18-monotonic-operations'
import { Lecture08ReplicationSlide19CausalConsistency } from './19-causal-consistency'
import { Lecture08ReplicationSlide20MultipleLeaders } from './20-multiple-leaders'
import { Lecture08ReplicationSlide21Conflicts } from './21-conflicts'
import { Lecture08ReplicationSlide22ConflictResolution } from './22-conflict-resolution'
import { Lecture08ReplicationSlide23Deletion } from './23-deletion'
import { Lecture08ReplicationSlide24LeaderlessReplication } from './24-leaderless-replication'
import { Lecture08ReplicationSlide25Quorum } from './25-quorum'
import { Lecture08ReplicationSlide26Monitoring } from './26-monitoring'
import { Lecture08ReplicationSlide27ChoosingGuarantees } from './27-choosing-guarantees'
import { LectureClosingSlide } from '../../../components/lecture-closing-slide'
import { LectureFeedbackSlide } from '../../../components/lecture-feedback-slide'

export const slides = [
    <Lecture08ReplicationSlide01Cover key="01-cover" />,
    <Lecture08ReplicationSlide02WhyCopies key="02-why-copies" />,
    <Lecture08ReplicationSlide03Backup key="03-backup" />,
    <Lecture08ReplicationSlide04Changes key="04-changes" />,
    <Lecture08ReplicationSlide05Leader key="05-leader" />,
    <Lecture08ReplicationSlide06Synchronous key="06-synchronous" />,
    <Lecture08ReplicationSlide07Asynchronous key="07-asynchronous" />,
    <Lecture08ReplicationSlide08Confirmations key="08-confirmations" />,
    <Lecture08ReplicationSlide09CopyCount key="09-copy-count" />,
    <Lecture08ReplicationSlide10TransferChanges key="10-transfer-changes" />,
    <Lecture08ReplicationSlide11NewReplica key="11-new-replica" />,
    <Lecture08ReplicationSlide12LeaderFailure key="12-leader-failure" />,
    <Lecture08ReplicationSlide13TwoLeaders key="13-two-leaders" />,
    <Lecture08ReplicationSlide14LastWrites key="14-last-writes" />,
    <Lecture08ReplicationSlide15ReplicationLag key="15-replication-lag" />,
    <Lecture08ReplicationSlide16EventualConsistency key="16-eventual-consistency" />,
    <Lecture08ReplicationSlide17ReadOwnWrites key="17-read-own-writes" />,
    <Lecture08ReplicationSlide18MonotonicOperations key="18-monotonic-operations" />,
    <Lecture08ReplicationSlide19CausalConsistency key="19-causal-consistency" />,
    <Lecture08ReplicationSlide20MultipleLeaders key="20-multiple-leaders" />,
    <Lecture08ReplicationSlide21Conflicts key="21-conflicts" />,
    <Lecture08ReplicationSlide22ConflictResolution key="22-conflict-resolution" />,
    <Lecture08ReplicationSlide23Deletion key="23-deletion" />,
    <Lecture08ReplicationSlide24LeaderlessReplication key="24-leaderless-replication" />,
    <Lecture08ReplicationSlide25Quorum key="25-quorum" />,
    <Lecture08ReplicationSlide26Monitoring key="26-monitoring" />,
    <Lecture08ReplicationSlide27ChoosingGuarantees key="27-choosing-guarantees" />,
    <LectureClosingSlide key="28-closing" number={8} />,
    <LectureFeedbackSlide key="29-feedback" number={8} />
]
