import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import newReplicaIllustration from '../assets/11-new-replica.jpg'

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
                display: 'flex',
                alignItems: 'center',
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half
            }}
        >
            {children}
        </div>
    )
}

export function Lecture08ReplicationSlide11NewReplica() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gridTemplateRows: '1.4fr 1fr',
                    gap: 0,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '1 / 3'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '2'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '2'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <div
                    css={{
                        gridColumn: '1/3',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Новая или восстановленная реплика</h1>
                    <p>Реплике нужна исходная копия данных и все изменения после её снимка.</p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p>Снимок → загрузка на реплику → применение журнала → догон лидера</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <p>Пока реплика догоняет лидера, журнал должен сохранять необходимые изменения.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '3',
                        gridRow: '1 / 3',
                        aspectRatio: '1003 / 1568',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={newReplicaIllustration}
                        alt="Снимок данных лидера и последующие изменения журнала передаются новой реплике"
                        css={{ height: '100%', width: 'auto', borderRadius: theme.radius - 12, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
