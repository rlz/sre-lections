import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture10MonitoringSlide15Percentiles() {
    const theme = useSlidesTheme()
    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '1.2fr 0.9fr 0.95fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridColumn: '1', gridRow: '1 / 5' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1', gridRow: '2 / 5' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '1', gridRow: '3 / 5' }, theme.backgrounds.gradient('accent-2')]} />
                <PanelWithMargin margin={12} css={[{ gridColumn: '1', gridRow: '4 / 5' }, theme.backgrounds.gradient('accent-3')]} />
                <div css={{ gridColumn: '1', gridRow: '1', padding: theme.spacings.half }}>
                    <h1>Медиана и перцентиль</h1>
                </div>
                <div css={{ gridColumn: '1', gridRow: '2', padding: theme.spacings.half }}>
                    <p>Упорядочим значения: 10, 20, 30, 40, 50 мс. Медиана — 30 мс.</p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '3', padding: theme.spacings.half }}>
                    <p>P95 — порог, на котором или ниже которого находится примерно 95% наблюдений.</p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '4', padding: theme.spacings.half, color: theme.colors.textDark }}>
                    <p>Перцентиль помогает увидеть медленный край распределения, который скрывает среднее.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
