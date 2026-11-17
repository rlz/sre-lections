import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/21-inverted-index.jpg'

export function Lecture07DataStorageSlide21InvertedIndex() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={21}>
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
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Инвертированный индекс</h1>
                    <p>
                        Инвертированный индекс для каждого слова хранит список документов, где оно встречается. Так можно найти документы по
                        словам запроса и сопоставить полученные списки.
                    </p>
                </div>
                <img
                    src={illustration}
                    alt="Списки документов для слов «зелёный» и «чай» имеют общий документ"
                    css={[{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
            </Panel>
        </LectureContentSlide>
    )
}
