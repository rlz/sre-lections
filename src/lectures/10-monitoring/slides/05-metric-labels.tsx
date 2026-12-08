import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

interface TextBlockProps {
    gridColumn: string
    gridRow: string
    textDark?: boolean
    children: React.ReactNode
}

function TextBlock({ gridColumn, gridRow, textDark, children }: TextBlockProps) {
    const theme = useSlidesTheme()

    return (
        <div
            css={{
                gridColumn,
                gridRow,
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half
            }}
        >
            {children}
        </div>
    )
}

export function Lecture10MonitoringSlide05MetricLabels() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '1.6fr 1fr 1.05fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '1 / 4'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '2 / 4'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <div css={{ gridColumn: '1', gridRow: '1', padding: theme.spacings.half, display: 'flex', flexDirection: 'column' }}>
                    <h1>Имя и атрибуты метрики</h1>
                    <p css={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5em', margin: 0 }}>
                        http_requests_total&#123;service="shop", status="500"&#125;
                    </p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Имя обозначает показатель, атрибуты уточняют, к каким запросам он относится.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3" textDark>
                    <p css={{ marginBottom: 0 }}>Другое сочетание значений атрибутов — отдельный временной ряд.</p>
                </TextBlock>
            </div>
        </LectureContentSlide>
    )
}
