import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/20-lsm-tree.jpg'

export function Lecture07DataStorageSlide20SstableAndLsmTree() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={20}>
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
                    <h1>SSTable и LSM-дерево</h1>
                    <p>
                        В LSM-дереве изменения сначала собираются в памяти, затем записываются на диск в отсортированные таблицы SSTable.
                        Таблицы периодически объединяются; при чтении может понадобиться проверить несколько таблиц.
                    </p>
                </div>
                <img
                    src={illustration}
                    alt="Изменения попадают в память и отсортированные таблицы, которые затем объединяются"
                    css={[{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
            </Panel>
        </LectureContentSlide>
    )
}
