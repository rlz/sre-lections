import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/10-illustration.jpg'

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

export function Lecture10MonitoringSlide10Gauge() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 3'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 3'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Gauge: измеряем текущее состояние</h1>
                    <p>Gauge может расти и уменьшаться: например, температура процессора или свободное место на диске.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>
                        Значение показывает состояние в момент измерения, но не всё, что происходило между измерениями.
                    </p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 16px)',
                        margin: 8,
                        gridColumn: '2',
                        gridRow: '1 / 3',
                        aspectRatio: '1024 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={illustration}
                        alt=""
                        css={{ display: 'block', height: '100%', width: 'auto', borderRadius: theme.radius - 8, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
