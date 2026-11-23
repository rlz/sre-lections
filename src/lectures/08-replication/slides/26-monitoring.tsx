import { Panel, useSlidesTheme } from 'rlz-web-slides'

import { LectureContentSlide } from '../../../components/lecture-content-slide'

export function Lecture08ReplicationSlide26Monitoring() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <div
                css={{
                    display: 'grid',
                    height: '100%',
                    gridTemplateColumns: '1fr 1fr',
                    gridTemplateRows: '2fr 1fr 1fr'
                }}
            >
                <Panel css={{ gridRow: '1 / 4', gridColumn: '1 / 3' }} />
                <Panel css={[{ gridRow: '2 / 4', gridColumn: '1 / 3', margin: 4 }, theme.backgrounds.gradient('neutral')]} />
                <div
                    css={{
                        gridRow: '1',
                        gridColumn: '1 / 3',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Что наблюдать?</h1>
                    <p>Метрики помогают заметить не только отказ, но и растущее окно устаревших или ещё не скопированных данных.</p>
                </div>
                <div
                    css={{
                        gridRow: '2',
                        gridColumn: '1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: theme.spacings.half,
                        color: theme.colors.textLight,
                        margin: 8
                    }}
                >
                    Задержка доставки и применения изменений
                </div>
                <Panel
                    css={[
                        {
                            gridRow: '2',
                            gridColumn: '2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: 8
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                >
                    Отставание реплик по позиции журнала
                </Panel>
                <Panel
                    css={[
                        {
                            gridRow: '3',
                            gridColumn: '1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: 8
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                >
                    Доступность и состояние лидера и реплик
                </Panel>
                <div
                    css={{
                        gridRow: '3',
                        gridColumn: '2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: theme.spacings.half,
                        color: theme.colors.textLight,
                        margin: 8
                    }}
                >
                    Запас места под журнал и возможность восстановить отставшую реплику
                </div>
            </div>
        </LectureContentSlide>
    )
}
