import { Lecture11FailureDetectionSlide01Cover } from './01-cover'
import { Lecture11FailureDetectionSlide02FailureQuestions } from './02-failure-questions'
import { Lecture11FailureDetectionSlide03DetectionPaths } from './03-detection-paths'
import { Lecture11FailureDetectionSlide04UserReports } from './04-user-reports'
import { Lecture11FailureDetectionSlide05ExternalChecks } from './05-external-checks'
import { Lecture11FailureDetectionSlide06SelfDiagnosis } from './06-self-diagnosis'
import { Lecture11FailureDetectionSlide07MetricSignals } from './07-metric-signals'
import { Lecture11FailureDetectionSlide08RedMetrics } from './08-red-metrics'
import { Lecture11FailureDetectionSlide09DefiningErrors } from './09-defining-errors'
import { Lecture11FailureDetectionSlide10Retries } from './10-retries'
import { Lecture11FailureDetectionSlide11SuccessfulRequests } from './11-successful-requests'
import { Lecture11FailureDetectionSlide12FewerRequests } from './12-fewer-requests'
import { Lecture11FailureDetectionSlide13MoreRequests } from './13-more-requests'
import { Lecture11FailureDetectionSlide14Thresholds } from './14-thresholds'
import { Lecture11FailureDetectionSlide15LowTraffic } from './15-low-traffic'
import { Lecture11FailureDetectionSlide16Seasonality } from './16-seasonality'
import { Lecture11FailureDetectionSlide17TypicalSeasonality } from './17-typical-seasonality'
import { Lecture11FailureDetectionSlide18QuietNights } from './18-quiet-nights'
import { Lecture11FailureDetectionSlide20RequestDrop } from './20-request-drop'
import { Lecture11FailureDetectionSlide21SuccessfulOperationsDrop } from './21-successful-operations-drop'
import { Lecture11FailureDetectionSlide22IncreasedSuccesses } from './22-increased-successes'
import { Lecture11FailureDetectionSlide23LowActivityFailure } from './23-low-activity-failure'
import { Lecture11FailureDetectionSlide24RecurringFailure } from './24-recurring-failure'
import { Lecture11FailureDetectionSlide19HistoricalThresholds } from './19-historical-thresholds'
import { Lecture11FailureDetectionSlide25Anomalies } from './25-anomalies'
import { Lecture11FailureDetectionSlide26InvisibleFailures } from './26-invisible-failures'
import { Lecture11FailureDetectionSlide27CombinedSignals } from './27-combined-signals'
import { LectureClosingSlide } from '../../../components/lecture-closing-slide'
import { LectureFeedbackSlide } from '../../../components/lecture-feedback-slide'

export const slides = [
    <Lecture11FailureDetectionSlide01Cover key="01-cover" />,
    <Lecture11FailureDetectionSlide02FailureQuestions key="02-failure-questions" />,
    <Lecture11FailureDetectionSlide03DetectionPaths key="03-detection-paths" />,
    <Lecture11FailureDetectionSlide04UserReports key="04-user-reports" />,
    <Lecture11FailureDetectionSlide05ExternalChecks key="05-external-checks" />,
    <Lecture11FailureDetectionSlide06SelfDiagnosis key="06-self-diagnosis" />,
    <Lecture11FailureDetectionSlide07MetricSignals key="07-metric-signals" />,
    <Lecture11FailureDetectionSlide08RedMetrics key="08-red-metrics" />,
    <Lecture11FailureDetectionSlide09DefiningErrors key="09-defining-errors" />,
    <Lecture11FailureDetectionSlide10Retries key="10-retries" />,
    <Lecture11FailureDetectionSlide11SuccessfulRequests key="11-successful-requests" />,
    <Lecture11FailureDetectionSlide12FewerRequests key="12-fewer-requests" />,
    <Lecture11FailureDetectionSlide13MoreRequests key="13-more-requests" />,
    <Lecture11FailureDetectionSlide14Thresholds key="14-thresholds" />,
    <Lecture11FailureDetectionSlide15LowTraffic key="15-low-traffic" />,
    <Lecture11FailureDetectionSlide16Seasonality key="16-seasonality" />,
    <Lecture11FailureDetectionSlide17TypicalSeasonality key="17-typical-seasonality" />,
    <Lecture11FailureDetectionSlide18QuietNights key="18-quiet-nights" />,
    <Lecture11FailureDetectionSlide19HistoricalThresholds key="19-historical-thresholds" />,
    <Lecture11FailureDetectionSlide20RequestDrop key="20-request-drop" />,
    <Lecture11FailureDetectionSlide21SuccessfulOperationsDrop key="21-successful-operations-drop" />,
    <Lecture11FailureDetectionSlide22IncreasedSuccesses key="22-increased-successes" />,
    <Lecture11FailureDetectionSlide23LowActivityFailure key="23-low-activity-failure" />,
    <Lecture11FailureDetectionSlide24RecurringFailure key="24-recurring-failure" />,
    <Lecture11FailureDetectionSlide25Anomalies key="25-anomalies" />,
    <Lecture11FailureDetectionSlide26InvisibleFailures key="26-invisible-failures" />,
    <Lecture11FailureDetectionSlide27CombinedSignals key="27-combined-signals" />,
    <LectureClosingSlide key="28-closing" number={11} />,
    <LectureFeedbackSlide key="29-feedback" number={11} />
]
