import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import twoLeadersIllustration from '../assets/13-two-leaders.jpg'

export function Lecture08ReplicationSlide13TwoLeaders() {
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
                    <h1>Опасность двух лидеров</h1>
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
                        src={twoLeadersIllustration}
                        alt="Два лидера разделены разрывом сети; шлагбаум блокирует запись прежнего лидера в хранилище"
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
                    <p>Прежний лидер может продолжить принимать записи после выбора нового.</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>
                        Нужен механизм, который не позволит устаревшему лидеру изменять данные: например, отключение узла или проверка
                        актуального права на запись.
                    </p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
