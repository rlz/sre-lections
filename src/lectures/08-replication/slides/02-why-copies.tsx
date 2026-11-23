import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import whyCopiesIllustration from '../assets/02-why-copies.jpg'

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

export function Lecture08ReplicationSlide02WhyCopies() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gridTemplateRows: '1.4fr 1fr 1fr 1fr',
                    gap: 0,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '1 / 5'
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
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '4'
                        },
                        theme.backgrounds.gradient('accent-3')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '4'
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
                    <h1>Зачем нужны копии?</h1>
                    <p>Репликация хранит копии данных на нескольких узлах, соединённых сетью.</p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p>
                        <strong>Отказоустойчивость</strong>
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <p>Если один узел недоступен, другой может продолжить работу.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p>
                        <strong>Близость к пользователю</strong>
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="3" textDark>
                    <p>Копия рядом с пользователем может уменьшить задержку чтения.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="4" textDark>
                    <p>
                        <strong>Нагрузка</strong>
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="4" textDark>
                    <p>Чтения можно распределить между несколькими копиями.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '3',
                        gridRow: '1 / 5',
                        aspectRatio: '1024 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={whyCopiesIllustration}
                        alt="Пользователи обращаются к двум работающим серверам с копиями данных; третий сервер отключён"
                        css={{
                            display: 'block',
                            height: '100%',
                            width: 'auto',
                            borderRadius: theme.radius - 12,
                            ...theme.shadows.low
                        }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
