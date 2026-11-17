import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide12FullTextSearch() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={12}>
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
                    <h1>Полнотекстовый поиск</h1>
                    <p>Найти товары по словам «зелёный чай»</p>
                    <p>Elasticsearch анализирует текст; результат зависит от настройки анализатора</p>
                    <p>
                        Полнотекстовый поиск может учитывать формы слов и ранжировать результаты; точное совпадение поля решает другую
                        задачу
                    </p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>Elasticsearch</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'GET products/_search\n{ "query": { "match": {\n  "description": "зелёный чай"\n} } }'}
                    </code>
                    <h2>PostgreSQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {
                            "SELECT * FROM products\nWHERE to_tsvector('russian', description)\n  @@ plainto_tsquery('russian',\n    'зелёный чай');"
                        }
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
