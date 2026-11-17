import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide11FieldFiltering() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={11}>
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
                    <h1>Фильтрация</h1>
                    <p>Найти заказы дороже 1000 ₽</p>
                    <p>Cassandra: ALLOW FILTERING может потребовать полного сканирования</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'SELECT * FROM orders\nWHERE total > 1000'}
                    </code>
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'db.orders.find({ total: { $gt: 1000 } })'}
                    </code>
                    <h2>Cassandra (CQL)</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'SELECT * FROM orders\nWHERE total > 1000 ALLOW FILTERING;'}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
