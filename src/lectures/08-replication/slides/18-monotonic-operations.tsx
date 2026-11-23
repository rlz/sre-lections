import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/18-monotonic-operations.jpg'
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

export function Lecture08ReplicationSlide18MonotonicOperations() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gridTemplateRows: '1.4fr 1fr 1fr',
                    gap: 0,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '1 / 4'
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
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '3'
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
                    <h1>Монотонные чтения и записи</h1>
                    <p>Закрепление за одной репликой может помочь с чтением, пока эта реплика доступна и не откатывается.</p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p>Монотонное чтение</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <p>Пользователь, уже увидевший новую версию, при следующем чтении не возвращается к более старой.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p>Монотонная запись</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="3" textDark>
                    <p>Изменения одного клиента применяются в том порядке, в котором он их отправил.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '3',
                        gridRow: '1 / 4',
                        aspectRatio: '1122 / 1402',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={illustration}
                        alt="Последовательные чтения версий и применение изменений в том же порядке"
                        css={{ height: '100%', width: 'auto', borderRadius: theme.radius - 12, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
