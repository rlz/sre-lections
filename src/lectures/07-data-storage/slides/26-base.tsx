import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'

export function Lecture07DataStorageSlide26Base() {
    const theme = useSlidesTheme()
    const blocks = [
        {
            letter: 'BA',
            title: 'Basically Available · доступность',
            text: 'Система стремится отвечать на запросы даже при недоступности части узлов.'
        },
        {
            letter: 'S',
            title: 'Soft state · изменчивое состояние',
            text: 'Состояние копии может измениться, когда до неё дойдут прежние обновления.'
        },
        {
            letter: 'E',
            title: 'Eventually consistent · согласованность в конечном счёте',
            text: 'Если новых изменений нет и обмен восстановлен, копии со временем сходятся.'
        }
    ]

    return (
        <LectureContentSlide number={7}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '0.5fr 1.2fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridColumn: '1', gridRow: '1 / 3' }, theme.backgrounds.gradient('light')]} />
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>BASE: доступность и согласованность</h1>
                    <p>BASE описывает подход к распределённым данным, при котором копии могут временно различаться.</p>
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '2',
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gridTemplateRows: 'repeat(3, minmax(0, 1fr))',
                        minHeight: 0
                    }}
                >
                    <Panel
                        css={[
                            {
                                gridColumn: '1',
                                gridRow: '1 / 4',
                                margin: 4,
                                marginTop: 0
                            },
                            theme.backgrounds.gradient('accent-1')
                        ]}
                    />
                    <Panel
                        css={[
                            {
                                gridColumn: '1',
                                gridRow: '2 / 4',
                                margin: 8,
                                marginTop: 0
                            },
                            theme.backgrounds.gradient('accent-2')
                        ]}
                    />
                    <Panel
                        css={[
                            {
                                gridColumn: '1',
                                gridRow: '3',
                                margin: 12,
                                marginTop: 0
                            },
                            theme.backgrounds.gradient('accent-3')
                        ]}
                    />
                    {blocks.map((block, index) => (
                        <div
                            key={block.letter}
                            css={{
                                gridColumn: '1',
                                gridRow: `${index + 1}`,
                                padding: theme.spacings.half,
                                paddingTop: theme.spacings.compact,
                                ...(index === 2 && {
                                    color: theme.backgrounds.gradient('accent-3').color
                                })
                            }}
                        >
                            <h2>
                                {block.letter} · {block.title}
                            </h2>
                            <p>{block.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </LectureContentSlide>
    )
}
