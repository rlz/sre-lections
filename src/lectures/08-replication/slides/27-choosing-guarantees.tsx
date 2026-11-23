import { Panel, useSlidesTheme } from 'rlz-web-slides'

import { LectureContentSlide } from '../../../components/lecture-content-slide'

export function Lecture08ReplicationSlide27ChoosingGuarantees() {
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
                    <h1>Выбираем гарантии под задачу</h1>
                    <p>
                        Репликация повышает устойчивость и распределяет нагрузку, но требует явных решений о времени, отказах и
                        согласованности.
                    </p>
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
                    Какие данные можно читать с задержкой?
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
                    Сколько подтверждённых изменений допустимо потерять при отказе?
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
                    Как долго система может оставаться без записи?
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
                    Кто и как разрешает конфликты?
                </div>
            </div>
        </LectureContentSlide>
    )
}
