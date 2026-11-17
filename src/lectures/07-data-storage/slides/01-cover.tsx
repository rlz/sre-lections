import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import { useSlidesTheme } from 'rlz-web-slides'
import coverIllustration from '../assets/01-cover-data-storage.jpg'

export function Lecture07DataStorageSlide01Cover() {
    const theme = useSlidesTheme()

    return (
        <LectureCoverSlide
            number={7}
            title="Хранение данных"
            summary="Как выбирать модель хранения и доступа под задачи системы"
            panelPadding={0}
        >
            <div
                css={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    height: '100%'
                }}
            >
                <img
                    src={coverIllustration}
                    alt="Юный студент шагает по цилиндрам баз данных с индексами B-tree, Key-Value и полнотекстовым поиском"
                    css={[
                        {
                            width: 'calc(100% - 8px)',
                            height: 'auto',
                            margin: 4,
                            borderRadius: theme.radius - 4
                        },
                        theme.shadows.low
                    ]}
                />
                <div css={{ padding: theme.spacings.half }}>
                    <ul css={{ margin: 0 }}>
                        <li>Модели данных и запросов</li>
                        <li>Индексы, локальность и нагрузка</li>
                        <li>Согласованность и надёжность</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
