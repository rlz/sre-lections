import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import illustration from '../assets/01-illustration.jpg'
import { useSlidesTheme } from 'rlz-web-slides'

export function Lecture12AlertingSlide01Cover() {
    const theme = useSlidesTheme()
    return (
        <LectureCoverSlide
            number={12}
            title="Алертирование"
            summary="Как привлечь внимание инженера к проблеме, которая требует срочного действия."
            panelPadding={0}
        >
            <div css={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img
                    src={illustration}
                    alt="Дежурный инженер получает сигнал и проверяет состояние сервиса"
                    css={[{ width: 'calc(100% - 8px)', height: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
                <div css={{ padding: theme.spacings.half }}>
                    <strong>В этой лекции</strong>
                    <ul css={{ margin: 0 }}>
                        <li>Какие сигналы отправлять</li>
                        <li>Кому и как доставлять алерт</li>
                        <li>Как уменьшить шум и проверить доставку</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
