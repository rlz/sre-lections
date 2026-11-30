import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { PanelWithMargin } from '../components/PanelWithMargin'

export function TemplateSlide17() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <Panel
                css={{
                    display: 'flex',
                    gap: theme.spacings.half,
                    height: '100%',
                    padding: 0
                }}
            >
                <div
                    css={{
                        flex: 1,
                        minWidth: 0,
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Заголовок слайда</h1>
                    <p>Пояснительный текст</p>
                </div>
                <PanelWithMargin
                    margin={4}
                    css={[{ flex: 1, minWidth: 0, padding: theme.spacings.half }, theme.backgrounds.gradient('dark')]}
                >
                    <h2>Заголовок блока</h2>
                    <p>Текст на тёмной панели</p>
                </PanelWithMargin>
            </Panel>
        </LectureContentSlide>
    )
}
