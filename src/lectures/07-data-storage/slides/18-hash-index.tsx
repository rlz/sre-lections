import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/18-hash-index.jpg'

export function Lecture07DataStorageSlide18HashIndex() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={18}>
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
                    <h1>Хеш-индекс</h1>
                    <p>
                        Хеш-функция преобразует ключ в адрес, по которому можно найти запись. Такой индекс удобен для поиска по точному
                        значению, но не для поиска по диапазону.
                    </p>
                </div>
                <img
                    src={illustration}
                    alt="Ключ проходит через хеш-функцию к ячейке и документу"
                    css={[{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
            </Panel>
        </LectureContentSlide>
    )
}
