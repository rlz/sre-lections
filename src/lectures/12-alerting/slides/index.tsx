import { Lecture12AlertingSlide01Cover } from './01-cover'
import { Lecture12AlertingSlide02DetectionAndResponse } from './02-detection-and-response'
import { Lecture12AlertingSlide03UrgentAlerts } from './03-urgent-alerts'
import { Lecture12AlertingSlide04AlertNoise } from './04-alert-noise'
import { Lecture12AlertingSlide05AlertOwnership } from './05-alert-ownership'
import { Lecture12AlertingSlide06MultipleSignals } from './06-multiple-signals'
import { Lecture12AlertingSlide07Grouping } from './07-grouping'
import { Lecture12AlertingSlide08Silencing } from './08-silencing'
import { Lecture12AlertingSlide09AlertRecipient } from './09-alert-recipient'
import { Lecture12AlertingSlide10OnCallRotation } from './10-on-call-rotation'
import { Lecture12AlertingSlide11DeliveryAndAcknowledgement } from './11-delivery-and-acknowledgement'
import { Lecture12AlertingSlide12Escalation } from './12-escalation'
import { Lecture12AlertingSlide13AlertContent } from './13-alert-content'
import { Lecture12AlertingSlide14NonUrgentSignals } from './14-non-urgent-signals'
import { Lecture12AlertingSlide15AlertingFailures } from './15-alerting-failures'
import { Lecture12AlertingSlide16DeliveryTesting } from './16-delivery-testing'
import { Lecture12AlertingSlide17AlertPath } from './17-alert-path'
import { LectureClosingSlide } from '../../../components/lecture-closing-slide'
import { LectureFeedbackSlide } from '../../../components/lecture-feedback-slide'

export const slides = [
    <Lecture12AlertingSlide01Cover key="01-cover" />,
    <Lecture12AlertingSlide02DetectionAndResponse key="02-detection-and-response" />,
    <Lecture12AlertingSlide03UrgentAlerts key="03-urgent-alerts" />,
    <Lecture12AlertingSlide04AlertNoise key="04-alert-noise" />,
    <Lecture12AlertingSlide05AlertOwnership key="05-alert-ownership" />,
    <Lecture12AlertingSlide06MultipleSignals key="06-multiple-signals" />,
    <Lecture12AlertingSlide07Grouping key="07-grouping" />,
    <Lecture12AlertingSlide08Silencing key="08-silencing" />,
    <Lecture12AlertingSlide09AlertRecipient key="09-alert-recipient" />,
    <Lecture12AlertingSlide10OnCallRotation key="10-on-call-rotation" />,
    <Lecture12AlertingSlide11DeliveryAndAcknowledgement key="11-delivery-and-acknowledgement" />,
    <Lecture12AlertingSlide12Escalation key="12-escalation" />,
    <Lecture12AlertingSlide13AlertContent key="13-alert-content" />,
    <Lecture12AlertingSlide14NonUrgentSignals key="14-non-urgent-signals" />,
    <Lecture12AlertingSlide15AlertingFailures key="15-alerting-failures" />,
    <Lecture12AlertingSlide16DeliveryTesting key="16-delivery-testing" />,
    <Lecture12AlertingSlide17AlertPath key="17-alert-path" />,
    <LectureClosingSlide key="18-closing" number={12} />,
    <LectureFeedbackSlide key="19-feedback" number={12} />
]
