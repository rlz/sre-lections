import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture08ReplicationSlide20MultipleLeaders() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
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
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Несколько лидеров</h1>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Несколько узлов принимают записи и обмениваются изменениями.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '2',
                        padding: theme.spacings.half
                    }}
                >
                    <p>Запись может оставаться доступной ближе к пользователю или во время разрыва связи.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '3',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('accent-3').color
                    }}
                >
                    <p>Одновременные изменения одного объекта могут конфликтовать.</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '4',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('dark').color
                    }}
                >
                    <p>Устройство с офлайн-редактированием — пример источника изменений, который синхронизируется позже.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
