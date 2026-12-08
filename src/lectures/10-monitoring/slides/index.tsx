import { Lecture10MonitoringSlide01Cover } from './01-cover'
import { Lecture10MonitoringSlide02WhyMonitoring } from './02-why-monitoring'
import { Lecture10MonitoringSlide03ThreeViews } from './03-three-views'
import { Lecture10MonitoringSlide04TimeSeries } from './04-time-series'
import { Lecture10MonitoringSlide05MetricLabels } from './05-metric-labels'
import { Lecture10MonitoringSlide06Cardinality } from './06-cardinality'
import { Lecture10MonitoringSlide07MetricCollection } from './07-metric-collection'
import { Lecture10MonitoringSlide08SamplingInterval } from './08-sampling-interval'
import { Lecture10MonitoringSlide09Counter } from './09-counter'
import { Lecture10MonitoringSlide10Gauge } from './10-gauge'
import { Lecture10MonitoringSlide11FastChanges } from './11-fast-changes'
import { Lecture10MonitoringSlide12Averages } from './12-averages'
import { Lecture10MonitoringSlide13Histogram } from './13-histogram'
import { Lecture10MonitoringSlide14MedianExercise } from './14-median-exercise'
import { Lecture10MonitoringSlide15Percentiles } from './15-percentiles'
import { Lecture10MonitoringSlide16MetricQueries } from './16-metric-queries'
import { Lecture10MonitoringSlide17PromqlRate } from './17-promql-rate'
import { Lecture10MonitoringSlide18PromqlErrors } from './18-promql-errors'
import { Lecture10MonitoringSlide19LogEvent } from './19-log-event'
import { Lecture10MonitoringSlide20LogStorage } from './20-log-storage'
import { Lecture10MonitoringSlide21LogCost } from './21-log-cost'
import { Lecture10MonitoringSlide22LogSampling } from './22-log-sampling'
import { Lecture10MonitoringSlide23LogsAsInterface } from './23-logs-as-interface'
import { Lecture10MonitoringSlide24Tracing } from './24-tracing'
import { Lecture10MonitoringSlide25TraceContext } from './25-trace-context'
import { Lecture10MonitoringSlide26TraceCost } from './26-trace-cost'
import { Lecture10MonitoringSlide27Investigation } from './27-investigation'
import { LectureClosingSlide } from '../../../components/lecture-closing-slide'
import { LectureFeedbackSlide } from '../../../components/lecture-feedback-slide'

export const slides = [
    <Lecture10MonitoringSlide01Cover key="01-cover" />,
    <Lecture10MonitoringSlide02WhyMonitoring key="02-why-monitoring" />,
    <Lecture10MonitoringSlide03ThreeViews key="03-three-views" />,
    <Lecture10MonitoringSlide04TimeSeries key="04-time-series" />,
    <Lecture10MonitoringSlide05MetricLabels key="05-metric-labels" />,
    <Lecture10MonitoringSlide06Cardinality key="06-cardinality" />,
    <Lecture10MonitoringSlide07MetricCollection key="07-metric-collection" />,
    <Lecture10MonitoringSlide08SamplingInterval key="08-sampling-interval" />,
    <Lecture10MonitoringSlide09Counter key="09-counter" />,
    <Lecture10MonitoringSlide10Gauge key="10-gauge" />,
    <Lecture10MonitoringSlide11FastChanges key="11-fast-changes" />,
    <Lecture10MonitoringSlide12Averages key="12-averages" />,
    <Lecture10MonitoringSlide13Histogram key="13-histogram" />,
    <Lecture10MonitoringSlide14MedianExercise key="14-median-exercise" />,
    <Lecture10MonitoringSlide15Percentiles key="15-percentiles" />,
    <Lecture10MonitoringSlide16MetricQueries key="16-metric-queries" />,
    <Lecture10MonitoringSlide17PromqlRate key="17-promql-rate" />,
    <Lecture10MonitoringSlide18PromqlErrors key="18-promql-errors" />,
    <Lecture10MonitoringSlide19LogEvent key="19-log-event" />,
    <Lecture10MonitoringSlide20LogStorage key="20-log-storage" />,
    <Lecture10MonitoringSlide21LogCost key="21-log-cost" />,
    <Lecture10MonitoringSlide22LogSampling key="22-log-sampling" />,
    <Lecture10MonitoringSlide23LogsAsInterface key="23-logs-as-interface" />,
    <Lecture10MonitoringSlide24Tracing key="24-tracing" />,
    <Lecture10MonitoringSlide25TraceContext key="25-trace-context" />,
    <Lecture10MonitoringSlide26TraceCost key="26-trace-cost" />,
    <Lecture10MonitoringSlide27Investigation key="27-investigation" />,
    <LectureClosingSlide key="28-closing" number={10} />,
    <LectureFeedbackSlide key="29-feedback" number={10} />
]
