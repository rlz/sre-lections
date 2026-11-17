import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import dataModelsIllustration from '../assets/04-data-models.jpg'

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

export function Lecture07DataStorageSlide04DataModels() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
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
                    <h1>Модель данных</h1>
                    <p>
                        Есть несколько популярных моделей данных. Разные предметные области по-разному кладутся на разные модели и дают в
                        итоге разное удобство работы. Но, кроме моделирования, разные модели могут давать разные возможности в сложности
                        запросов, транзакций, верификации отношений.
                    </p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <h3>Таблицы</h3>
                    <p>Связывают записи через общие ключи</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <h3>Документы</h3>
                    <p>Наборы связанных полей</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <h3>Графы</h3>
                    <p>Сущности и связи между ними</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="3" textDark>
                    <h3>И другие</h3>
                    <p>Иерархии описывают вложенные отношения; векторы — близость по смыслу; блобы и др.</p>
                </TextBlock>
                <div
                    css={[
                        {
                            height: 'calc(100% - 24px)',
                            gridColumn: '3',
                            gridRow: '1 / 4',
                            margin: 12,
                            minWidth: 0,
                            contain: 'size',
                            aspectRatio: '1003 / 1568',
                            borderRadius: theme.radius - 12,
                            overflow: 'hidden'
                        },
                        theme.shadows.low
                    ]}
                >
                    <img
                        src={dataModelsIllustration}
                        alt="Один заказ показан в реляционной, документной и графовой моделях"
                        css={{ width: '100%', height: '100%' }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
