import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide16ConditionalUpdate() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={16}>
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
                    <h1>Условное изменение</h1>
                    <p>Списать одну единицу товара, только если она есть в наличии</p>
                    <p>Если подходящей записи нет, ничего не изменится</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'UPDATE products SET stock = stock - 1\nWHERE id = 42 AND stock > 0;'}
                    </code>
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'db.products.updateOne(\n  { _id: 42, stock: { $gt: 0 } },\n  { $inc: { stock: -1 } }\n)'}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
