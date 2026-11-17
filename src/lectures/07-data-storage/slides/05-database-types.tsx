import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

interface TextBlockProps {
    gridColumn: string
    gridRow: string
    margin?: number
    textDark?: boolean
    children: React.ReactNode
}

function TextBlock({ gridColumn, gridRow, margin = 0, textDark, children }: TextBlockProps) {
    const theme = useSlidesTheme()

    return (
        <div
            css={{
                gridColumn,
                gridRow,
                margin,
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half
            }}
        >
            {children}
        </div>
    )
}

export function Lecture07DataStorageSlide05DatabaseTypes() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.05fr 1.1fr',
                    gridTemplateRows: '1.1fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridRow: '1 / 3', gridColumn: '1 / 4' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '2 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-2')]} />
                <PanelWithMargin margin={12} css={[{ gridColumn: '3', gridRow: '2' }, theme.backgrounds.gradient('accent-3')]} />
                <div
                    css={{
                        gridColumn: '1 / 4',
                        gridRow: '1',
                        padding: theme.spacings.half,
                        margin: 4,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <h1>Тип базы</h1>
                    <p>
                        Когда говорят про SQL/NoSQL/NewSQL, то речь идет не только про язык запросов, но и про возможности по работе с
                        транзакциями и ограничениями (constraints) для обеспечения сохранности и целостности данных.
                    </p>
                </div>
                <TextBlock gridColumn="1" gridRow="2" margin={8}>
                    <h2>SQL</h2>
                    <p>
                        SQL-базы дают реляционную модель и язык запросов SQL и, как правило, развитые транзакции и задание ограничений
                        (constraints)
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" margin={8}>
                    <h2>NoSQL</h2>
                    <p>
                        NoSQL — семейство нереляционных моделей: документы, ключи, графы и другие. Появились как более быстрые для частных
                        задач и масштабируемые альтернативы SQL за счет убирания строгих транзакций, ограничений и многих возможностей. Их
                        очень много, они очень разные, и часто они сделаны под частные случаи работы с данными.
                    </p>
                </TextBlock>
                <TextBlock gridColumn="3" gridRow="2" margin={12} textDark>
                    <h2>NewSQL</h2>
                    <p>
                        NewSQL стремится сохранить SQL и транзакционные гарантии при горизонтальном масштабировании; цена и предел
                        масштабирования зависят от распределения данных, характера запросов и необходимой координации.
                    </p>
                </TextBlock>
            </div>
        </LectureContentSlide>
    )
}
