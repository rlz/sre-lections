import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/04-illustration.jpg'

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

export function Lecture10MonitoringSlide04TimeSeries() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr 1.05fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 4'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 4'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Метрика — числовой ряд во времени</h1>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>
                        У каждого измерения есть значение и время. Из последовательности измерений получаем временной ряд.
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3" textDark>
                    <p css={{ marginBottom: 0 }}>Например: свободное место на диске — 80 ГБ в 12:00 и 75 ГБ в 13:00.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '2',
                        gridRow: '1 / 4',
                        aspectRatio: '1024 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={illustration}
                        alt=""
                        css={{ display: 'block', height: '100%', width: 'auto', borderRadius: theme.radius - 12, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
