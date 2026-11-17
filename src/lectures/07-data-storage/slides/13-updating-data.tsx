import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide13UpdatingData() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={13}>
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
                    <h1>Изменение</h1>
                    <p>Некоторые интерфейсы заменяют значение целиком; другие позволяют изменить отдельное поле</p>
                    <p>В MongoDB изменение одного документа атомарно; для атомарного изменения нескольких документов нужна транзакция</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"db.orders.updateOne({ _id: 42 },\n  { $set: { status: 'paid' } })"}
                    </code>
                    <h2>SQL</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {"UPDATE orders SET status = 'paid'\nWHERE id = 42;"}
                    </code>
                    <h2>Redis</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'HSET order:42 status paid'}
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
