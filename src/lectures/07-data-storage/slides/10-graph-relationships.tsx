import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide10GraphRelationships() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={10}>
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
                    <h1>Связи</h1>
                    <p>Найти знакомых Анны на расстоянии одного или двух переходов</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>Neo4j (Cypher)</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"MATCH (:Person {name: 'Анна'})\n  -[:KNOWS*1..2]->(p:Person)\nRETURN DISTINCT p.name"}
                    </code>
                    <h2>SPARQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {
                            "PREFIX ex: <https://example.org/>\nSELECT DISTINCT ?name WHERE {\n  ?a ex:name 'Анна';\n    (ex:knows|ex:knows/ex:knows) ?p.\n  ?p ex:name ?name\n}"
                        }
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
