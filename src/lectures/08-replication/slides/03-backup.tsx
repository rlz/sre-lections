import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import backupIllustration from '../assets/03-backup.jpg'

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

export function Lecture08ReplicationSlide03Backup() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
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
                    <h1>Репликация не заменяет резервную копию</h1>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Репликация распространяет изменения — в том числе ошибочное удаление или порчу данных.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3" textDark>
                    <p css={{ marginBottom: 0 }}>
                        Резервная копия позволяет вернуться к прежнему состоянию, если она сохранена отдельно и её можно восстановить.
                    </p>
                </TextBlock>
                <img
                    src={backupIllustration}
                    alt="Удаление документа распространяется на связанные серверы, а отдельный архив сохраняет прежнюю копию"
                    css={{
                        height: 'calc(100% - 24px)',
                        width: 'auto',
                        margin: 12,
                        gridColumn: '2',
                        gridRow: '1 / 4',
                        borderRadius: theme.radius - 12,
                        ...theme.shadows.low
                    }}
                />
            </div>
        </LectureContentSlide>
    )
}
