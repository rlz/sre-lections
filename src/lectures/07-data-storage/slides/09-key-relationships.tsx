import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide09KeyRelationships() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={9}>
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
                    <h1>Связи по ключу</h1>
                    <p>Найти заказы Анны и их суммы</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"SELECT o.id, o.total FROM orders o\nJOIN users u ON o.user_id = u.id\nWHERE u.name = 'Анна'"}
                    </code>
                    <h2>Neo4j (Cypher)</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"MATCH (:User {name: 'Анна'})\n  -[:PLACED]->(o:Order)\nRETURN o.id, o.total"}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
