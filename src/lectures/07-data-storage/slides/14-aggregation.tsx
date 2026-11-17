import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide14Aggregation() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={14}>
            <Panel
                css={{
                    display: 'flex',
                    gap: theme.spacings.half,
                    height: '100%',
                    padding: 0
                }}
            >
                <div
                    css={{
                        flex: 1,
                        minWidth: 0,
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Агрегация</h1>
                    <p>Посчитать сумму заказов за каждый день</p>
                    <p>GROUP BY объединяет заказы по дате, SUM считает сумму в каждой группе</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'SELECT order_date, SUM(total) AS revenue\nFROM orders GROUP BY order_date;'}
                    </code>
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"db.orders.aggregate([\n  { $group: { _id: '$order_date',\n    revenue: { $sum: '$total' } } }\n])"}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
