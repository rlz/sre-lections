import { useSlidesTheme } from 'rlz-web-slides'
import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import illustration from '../assets/01-illustration.jpg'

export function Lecture10MonitoringSlide01Cover() {
    const theme = useSlidesTheme()

    return (
        <LectureCoverSlide
            number={10}
            title="Мониторинг: метрики, логи и трассировка"
            summary="Как заметить сбой и разобраться, что происходит внутри сервиса."
            panelPadding={0}
        >
            <div css={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img
                    src={illustration}
                    alt="Инженер изучает метрики, события и путь запроса"
                    css={{
                        display: 'block',
                        width: 'calc(100% - 8px)',
                        height: 'auto',
                        margin: 4,
                        borderRadius: theme.radius - 4,
                        ...theme.shadows.low
                    }}
                />
                <div css={{ padding: theme.spacings.half }}>
                    <strong>В этой лекции</strong>
                    <ul css={{ margin: 0 }}>
                        <li>Метрики и запросы к ним</li>
                        <li>Логи событий</li>
                        <li>Путь запроса через сервисы</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
