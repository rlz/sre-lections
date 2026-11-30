import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/11-illustration.jpg'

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

export function Lecture09PartitioningSlide11ShardPlacement() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={9}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr 1.05fr 1.15fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 5'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 5'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '3 / 5'
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                />
                <PanelWithMargin
                    margin={12}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '4 / 5'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Назначение шардов узлам</h1>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <h2>Фиксированное назначение</h2>
                    <p css={{ marginBottom: 0 }}>Заранее задаём, какие шарды обслуживает каждый узел.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <h2>Таблица размещения</h2>
                    <p css={{ marginBottom: 0 }}>Маршрутизатор читает из неё, где сейчас находятся копии шарда.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="4" textDark>
                    <h2>Алгоритмически</h2>
                    <p css={{ marginBottom: 0 }}>Вычисляем узел каким-либо алгоритмом (консистентный хеш или rendezvous)</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 32px)',
                        margin: 16,
                        gridColumn: '2',
                        gridRow: '1 / 5',
                        aspectRatio: '1024 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={illustration}
                        alt="Три сервера с шардами и документами"
                        css={{ display: 'block', height: '100%', width: 'auto', borderRadius: theme.radius - 16, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
