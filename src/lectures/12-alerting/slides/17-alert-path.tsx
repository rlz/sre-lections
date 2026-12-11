import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/17-illustration.jpg'

export function Lecture12AlertingSlide17AlertPath() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={12} headerRight="Алертирование">
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gridTemplateRows: '1fr 1.05fr 1.1fr 1.4fr',
                    columnGap: theme.spacings.half,
                    height: '100%'
                }}
            >
                <Panel css={[{ gridColumn: '1 / 3', gridRow: '1 / 5' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '2', gridRow: '1 / 5' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '2', gridRow: '2 / 5' }, theme.backgrounds.gradient('accent-2')]} />
                <PanelWithMargin margin={12} css={[{ gridColumn: '2', gridRow: '3 / 5' }, theme.backgrounds.gradient('accent-3')]} />
                <PanelWithMargin margin={16} css={[{ gridColumn: '2', gridRow: '4 / 5' }, theme.backgrounds.gradient('dark')]} />

                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '1 / 5',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                    }}
                >
                    <div css={{ padding: theme.spacings.half }}>
                        <h1>Путь полезного алерта</h1>
                    </div>
                    <img
                        src={illustration}
                        alt="Путь сигнала к дежурному и переход к резервному при отсутствии ответа"
                        css={[{ width: 'calc(100% - 8px)', height: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                    />
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Сигнал требует срочного действия.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '2',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Система доставляет его конкретному дежурному и ждёт подтверждения.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '3',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('accent-3').color
                    }}
                >
                    <p>Без ответа вызов переходит следующему ответственному.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '4',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('dark').color
                    }}
                >
                    <p>Команда уменьшает шум и регулярно проверяет доставку.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
