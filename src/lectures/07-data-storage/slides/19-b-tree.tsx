import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/19-b-tree-v4.jpg'

export function Lecture07DataStorageSlide19BTree() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={19}>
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
                    <h1>B-дерево</h1>
                    <p>
                        B-дерево хранит ключи в упорядоченных узлах. По ветвям можно быстро найти нужное значение, а затем последовательно
                        прочитать соседние значения для запроса по диапазону.
                    </p>
                </div>
                <img
                    src={illustration}
                    alt="Трёхуровневое B-дерево с четырьмя ключами в раскрытых узлах и диапазонами в свёрнутых ветвях"
                    css={[{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
            </Panel>
        </LectureContentSlide>
    )
}
