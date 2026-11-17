import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide15SortingAndPagination() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={15}>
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
                    <h1>Сортировка и страницы</h1>
                    <p>Показать вторую страницу новых заказов: пропустить первые 10 и выбрать следующие 10</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'db.orders.find()\n  .sort({ created_at: -1, _id: -1 })\n  .skip(10).limit(10)'}
                    </code>
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'SELECT * FROM orders\nORDER BY created_at DESC, id DESC\nLIMIT 10 OFFSET 10;'}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
