import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/16-illustration.jpg'

export function Lecture09PartitioningSlide16Migration() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={9}>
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
                    <h1>Как перенести шард, пока идут записи?</h1>
                    <ol>
                        <li>Копируем снимок шарда на целевой узел.</li>
                        <li>Применяем на целевом узле изменения из журнала, накопленные после снимка.</li>
                        <li>
                            На переключении останавливаем запись на старом узле, догоняем последние изменения и направляем запросы на новый.
                        </li>
                        <li>Когда переключение проверено, старую копию можно удалить.</li>
                    </ol>
                </div>
                <img
                    src={illustration}
                    alt="Копирование шарда, применение изменений и переключение запросов"
                    css={{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4, ...theme.shadows.low }}
                />
            </Panel>
        </LectureContentSlide>
    )
}
