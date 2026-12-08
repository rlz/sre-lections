import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'

export function Lecture10MonitoringSlide14MedianExercise() {
    const theme = useSlidesTheme()
    return (
        <LectureContentSlide number={10}>
            <Panel css={{ height: '100%', display: 'flex', flexDirection: 'column', padding: theme.spacings.half }}>
                <h1>Задача: найдите медиану</h1>
                <div
                    css={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5em',
                        textAlign: 'center'
                    }}
                >
                    <p>
                        Время ответа пяти запросов: <strong>40, 10, 50, 20, 30 мс</strong>.
                    </p>
                    <p>Какое значение делит упорядоченные наблюдения пополам?</p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
