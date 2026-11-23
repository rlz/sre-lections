import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import changesIllustration from '../assets/04-changes.jpg'

export function Lecture08ReplicationSlide04Changes() {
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
                    <h1>Главная сложность — изменения</h1>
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
                        src={changesIllustration}
                        alt="На двух серверах хранятся одинаковые документы; ниже обновление ещё находится в пути ко второй копии"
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
                    <p>Неизменяемый файл достаточно скопировать и проверить.</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Если данные меняются, нужно доставить изменения на все копии и решить, что увидят пользователи до их применения.</p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
