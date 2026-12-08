import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture10MonitoringSlide19LogEvent() {
    const theme = useSlidesTheme()
    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '1.2fr 1fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridColumn: '1', gridRow: '1 / 4' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1', gridRow: '2 / 4' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '1', gridRow: '3 / 4' }, theme.backgrounds.gradient('accent-2')]} />
                <div css={{ gridColumn: '1', gridRow: '1', padding: theme.spacings.half, display: 'flex', flexDirection: 'column' }}>
                    <h1>Лог описывает событие</h1>
                    <p
                        css={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontSize: '1.3em',
                            margin: 0
                        }}
                    >
                        &#123; "time": "12:01:05", "service": "payment", "request_id": "a42", "error": "timeout" &#125;
                    </p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '2', padding: theme.spacings.half }}>
                    <p>Лог содержит время и сведения о событии: например, неудачной попытке оплаты.</p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '3', padding: theme.spacings.half }}>
                    <p>Структурированные поля позволяют искать по сервису, уровню ошибки или ID запроса.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
