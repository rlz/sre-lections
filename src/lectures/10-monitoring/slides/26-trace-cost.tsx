import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture10MonitoringSlide26TraceCost() {
    const theme = useSlidesTheme()
    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.05fr 1.1fr',
                    gridTemplateRows: '1.1fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridRow: '1 / 3', gridColumn: '1 / 4' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '2 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-2')]} />
                <PanelWithMargin margin={12} css={[{ gridColumn: '3', gridRow: '2' }, theme.backgrounds.gradient('accent-3')]} />
                <div
                    css={{
                        gridColumn: '1 / 4',
                        gridRow: '1',
                        padding: theme.spacings.half,
                        margin: 4,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <h1>Трассировка и стоимость</h1>
                </div>
                <div css={{ gridColumn: '1', gridRow: '2', margin: 8, padding: theme.spacings.half, color: theme.colors.textLight }}>
                    <p>Подробные спаны для каждого запроса могут требовать много ресурсов на передачу и хранение.</p>
                </div>
                <div css={{ gridColumn: '2', gridRow: '2', margin: 8, padding: theme.spacings.half, color: theme.colors.textLight }}>
                    <p>Выборка оставляет полные трассы части запросов; срок хранения часто ограничивают.</p>
                </div>
                <div css={{ gridColumn: '3', gridRow: '2', margin: 12, padding: theme.spacings.half, color: theme.colors.textDark }}>
                    <p>Редкая проблема может не попасть в выборку, поэтому способ отбора выбирают под задачу.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
