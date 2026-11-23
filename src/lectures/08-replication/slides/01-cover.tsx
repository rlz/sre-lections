import { useSlidesTheme } from 'rlz-web-slides'
import { LectureCoverSlide } from '../../../components/lecture-cover-slide'
import replicationIllustration from '../assets/01-replication.jpg'

export function Lecture08ReplicationSlide01Cover() {
    const theme = useSlidesTheme()

    return (
        <LectureCoverSlide
            number={8}
            title="Репликация данных"
            summary="Как хранить копии данных и управлять различиями между ними"
            panelPadding={0}
        >
            <div css={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <img
                    src={replicationIllustration}
                    alt="Пользователь передаёт документ серверу, а его копии распространяются на другие серверы"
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
                        <li>Лидер и распространение изменений</li>
                        <li>Отказы и задержка репликации</li>
                        <li>Конфликты и кворум</li>
                    </ul>
                </div>
            </div>
        </LectureCoverSlide>
    )
}
