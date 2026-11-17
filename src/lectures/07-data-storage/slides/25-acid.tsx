import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'

export function Lecture07DataStorageSlide25Acid() {
    const theme = useSlidesTheme()
    const blocks = [
        { letter: 'A', title: 'Atomicity · атомарность', text: 'Изменения транзакции применяются целиком или не применяются вовсе.' },
        { letter: 'C', title: 'Consistency · целостность', text: 'Транзакция сохраняет заданные правила целостности данных.' },
        {
            letter: 'I',
            title: 'Isolation · изоляция',
            text: 'Параллельные транзакции влияют друг на друга в пределах выбранного уровня изоляции.'
        },
        { letter: 'D', title: 'Durability · долговечность', text: 'После подтверждения транзакции её изменения сохраняются при сбое.' }
    ]

    return (
        <LectureContentSlide number={7}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '0.3fr 1.2fr',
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
                    <h1>ACID: свойства транзакций</h1>
                    <p>ACID описывает гарантии, которые база данных может предоставлять транзакциям.</p>
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '2',
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gridTemplateRows: 'repeat(4, minmax(0, 1fr))',
                        minHeight: 0
                    }}
                >
                    <Panel
                        css={[
                            {
                                gridColumn: '1',
                                gridRow: '1 / 5',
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
                                gridRow: '2 / 5',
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
                                gridRow: '3 / 5',
                                margin: 12,
                                marginTop: 0
                            },
                            theme.backgrounds.gradient('accent-3')
                        ]}
                    />
                    <Panel css={[{ gridColumn: '1', gridRow: '4', margin: 16, marginTop: 0 }, theme.backgrounds.gradient('dark')]} />
                    {blocks.map((block, index) => (
                        <div
                            key={block.letter}
                            css={{
                                gridColumn: '1',
                                gridRow: `${index + 1}`,
                                padding: theme.spacings.half,
                                paddingTop: theme.spacings.compact,
                                ...((index === 2 || index === 3) && {
                                    color: theme.backgrounds.gradient(index === 2 ? 'accent-3' : 'dark').color
                                })
                            }}
                        >
                            <h3>
                                {block.letter} · {block.title}
                            </h3>
                            <p>{block.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </LectureContentSlide>
    )
}
