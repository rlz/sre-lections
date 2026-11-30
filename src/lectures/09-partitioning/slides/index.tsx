import { Lecture09PartitioningSlide01Cover } from './01-cover'
import { Lecture09PartitioningSlide02WhyPartition } from './02-why-partition'
import { Lecture09PartitioningSlide03Replicas } from './03-replicas'
import { Lecture09PartitioningSlide04ReplicaPlacement } from './04-replica-placement'
import { Lecture09PartitioningSlide05TwoSteps } from './05-two-steps'
import { Lecture09PartitioningSlide06Range } from './06-range'
import { Lecture09PartitioningSlide07Hash } from './07-hash'
import { Lecture09PartitioningSlide08Directory } from './08-directory'
import { Lecture09PartitioningSlide09Affinity } from './09-affinity'
import { Lecture09PartitioningSlide10TimeKey } from './10-time-key'
import { Lecture09PartitioningSlide11ShardPlacement } from './11-shard-placement'
import { Lecture09PartitioningSlide12Modulo } from './12-modulo'
import { Lecture09PartitioningSlide13ConsistentHashing } from './13-consistent-hashing'
import { Lecture09PartitioningSlide14ManyShards } from './14-many-shards'
import { Lecture09PartitioningSlide15Splitting } from './15-splitting'
import { Lecture09PartitioningSlide16Migration } from './16-migration'
import { Lecture09PartitioningSlide17Routing } from './17-routing'
import { Lecture09PartitioningSlide18ScatterGather } from './18-scatter-gather'
import { Lecture09PartitioningSlide19ChoosingKey } from './19-choosing-key'
import { Lecture09PartitioningSlide20Monitoring } from './20-monitoring'
import { LectureClosingSlide } from '../../../components/lecture-closing-slide'
import { LectureFeedbackSlide } from '../../../components/lecture-feedback-slide'

export const slides = [
    <Lecture09PartitioningSlide01Cover key="01-cover" />,
    <Lecture09PartitioningSlide02WhyPartition key="02-why-partition" />,
    <Lecture09PartitioningSlide03Replicas key="03-replicas" />,
    <Lecture09PartitioningSlide04ReplicaPlacement key="04-replica-placement" />,
    <Lecture09PartitioningSlide05TwoSteps key="05-two-steps" />,
    <Lecture09PartitioningSlide06Range key="06-range" />,
    <Lecture09PartitioningSlide07Hash key="07-hash" />,
    <Lecture09PartitioningSlide08Directory key="08-directory" />,
    <Lecture09PartitioningSlide09Affinity key="09-affinity" />,
    <Lecture09PartitioningSlide10TimeKey key="10-time-key" />,
    <Lecture09PartitioningSlide11ShardPlacement key="11-shard-placement" />,
    <Lecture09PartitioningSlide12Modulo key="12-modulo" />,
    <Lecture09PartitioningSlide13ConsistentHashing key="13-consistent-hashing" />,
    <Lecture09PartitioningSlide14ManyShards key="14-many-shards" />,
    <Lecture09PartitioningSlide15Splitting key="15-splitting" />,
    <Lecture09PartitioningSlide16Migration key="16-migration" />,
    <Lecture09PartitioningSlide17Routing key="17-routing" />,
    <Lecture09PartitioningSlide18ScatterGather key="18-scatter-gather" />,
    <Lecture09PartitioningSlide19ChoosingKey key="19-choosing-key" />,
    <Lecture09PartitioningSlide20Monitoring key="20-monitoring" />,
    <LectureClosingSlide key="21-closing" number={9} />,
    <LectureFeedbackSlide key="22-feedback" number={9} />
]
