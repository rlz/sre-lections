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

export function Lecture11FailureDetectionSlide16Seasonality() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={11}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '1.6fr 1fr 1.05fr 1.15fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '1 / 5'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '2 / 5'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '3 / 5'
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                />
                <PanelWithMargin
                    margin={12}
                    css={[
                        {
                            gridColumn: '1',
                            gridRow: '4 / 5'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Активность меняется по расписанию</h1>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Сезонность — повторяющиеся, но не обязательно одинаковые изменения показателя.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p css={{ marginBottom: 0 }}>Активность может различаться по часам суток, дням недели и сезонам года.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="4" textDark>
                    <p css={{ marginBottom: 0 }}>Один и тот же поток запросов может быть обычным ночью и неожиданно низким днём.</p>
                </TextBlock>
            </div>
        </LectureContentSlide>
    )
}
