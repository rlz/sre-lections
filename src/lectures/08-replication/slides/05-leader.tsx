import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import leaderIllustration from '../assets/05-leader.jpg'

export function Lecture08ReplicationSlide05Leader() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <Panel
                css={{
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr) minmax(0, 1fr)',
                    gridTemplateRows: 'minmax(0, 0.3fr) minmax(0, 0.2fr) minmax(0, 1fr)',
                    padding: 0
                }}
            >
                <div css={{ gridColumn: '1 / 4', gridRow: '1', padding: theme.spacings.half }}>
                    <h1>Один лидер, несколько реплик</h1>
                </div>
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '3', margin: 4 }, theme.backgrounds.gradient('accent-1')]} />
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '2 / 4',
                        display: 'flex',
                        flexDirection: 'column',
                        padding: 8,
                        justifyContent: 'flex-end'
                    }}
                >
                    <img
                        src={leaderIllustration}
                        alt="Клиент отправляет запись лидеру, лидер передаёт изменения двум репликам, а данные при чтении возвращаются клиенту от трёх серверов"
                        css={{ width: 'calc(100% - 8px)', height: 'auto', margin: 4, borderRadius: theme.radius - 4, ...theme.shadows.low }}
                    />
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Лидер принимает записи и передаёт изменения репликам.</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Читать можно с лидера или с реплик — выбор влияет на нагрузку и свежесть данных.</p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
