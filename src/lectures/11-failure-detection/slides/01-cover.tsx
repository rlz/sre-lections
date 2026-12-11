import { useSlidesTheme } from 'rlz-web-slides'
import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import illustration from '../assets/01-illustration.jpg'

export function Lecture11FailureDetectionSlide01Cover() {
    const theme = useSlidesTheme()
    return (
        <LectureCoverSlide
            number={11}
            title="Детектирование сбоев"
            summary="Прямые и косвенные сигналы, RED-метрики и учёт сезонности."
            panelPadding={0}
        >
            <div css={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img
                    src={illustration}
                    alt="Инженер сопоставляет график запросов с сообщением пользователя и результатом проверки"
                    css={[{ width: 'calc(100% - 8px)', height: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
                <div css={{ padding: theme.spacings.half }}>
                    <strong>В этой лекции</strong>
                    <ul css={{ margin: 0 }}>
                        <li>Как заметить сбой</li>
                        <li>Ошибки и успешные запросы</li>
                        <li>Пороги и сезонность</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
