import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture07DataStorageSlide08KeyAccess() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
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
                    <h1>Доступ по ключу</h1>
                    <p>
                        Доступ по ключу позволяет быстро находить и извлекать данные из хранилища, используя уникальный идентификатор (ключ)
                        для каждой записи.
                    </p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>Redis</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {'SET r1 foo\nGET r1'}
                    </code>
                    <h2>MongoDB</h2>
                    <code css={{ marginTop: '2rem', display: 'block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                        {
                            "db.kv.replaceOne({ _id: 'r1' },\n  { _id: 'r1', value: 'foo' },\n  { upsert: true })\ndb.kv.findOne({ _id: 'r1' })"
                        }
                    </code>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
