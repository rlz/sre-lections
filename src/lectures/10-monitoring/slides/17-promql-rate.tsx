import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture10MonitoringSlide17PromqlRate() {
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
                    <h1>Пример запроса на PromQL</h1>
                    <p
                        css={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontSize: '1.5em',
                            margin: 0
                        }}
                    >
                        sum(rate(http_requests_total&#123;service="shop"&#125;[5m]))
                    </p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '2', padding: theme.spacings.half }}>
                    <p>rate оценивает скорость роста счётчика за последние 5 минут с учётом сбросов.</p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '3', padding: theme.spacings.half }}>
                    <p>sum складывает скорости всех подходящих рядов: получаем запросы в секунду для сервиса.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
