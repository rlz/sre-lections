import { useSlidesTheme } from 'rlz-web-slides'
import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import illustration from '../assets/01-illustration.jpg'

export function Lecture09PartitioningSlide01Cover() {
    const theme = useSlidesTheme()
    return (
        <LectureCoverSlide
            number={9}
            title="Партиционирование данных"
            summary="Как разделить данные между узлами и находить нужные записи."
            panelPadding={0}
        >
            <div css={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img
                    src={illustration}
                    alt="Сотрудница распределяет карточки заказов по трём ящикам"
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
                        <li>Ключ шардирования</li>
                        <li>Размещение и перенос шардов</li>
                        <li>Маршрутизация запросов</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
