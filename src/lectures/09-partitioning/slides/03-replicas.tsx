import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/03-illustration.jpg'

export function Lecture09PartitioningSlide03Replicas() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={9}>
            <Panel
                css={{
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr 1fr',
                    gridTemplateRows: 'minmax(0, 0.3fr) minmax(0, 0.2fr) minmax(0, 1fr)',
                    padding: 0
                }}
            >
                <div css={{ gridColumn: '1 / 4', gridRow: '1', padding: theme.spacings.half }}>
                    <h1>У каждого шарда могут быть реплики</h1>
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
                        src={illustration}
                        alt="Обе копии одного шарда недоступны, запрос ко второму доходит"
                        css={{
                            display: 'block',
                            width: 'calc(100% - 8px)',
                            height: 'auto',
                            margin: 4,
                            borderRadius: theme.radius - 4,
                            ...theme.shadows.low
                        }}
                    />
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Шардирование распределяет разные части данных. Репликация хранит копии каждой части на нескольких узлах.</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <p>
                        Если все копии одного шарда недоступны, запросы к нему остановятся. Запросы к остальным шардам могут продолжаться.
                    </p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
