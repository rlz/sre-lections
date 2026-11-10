import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { PanelWithMargin } from '../components/PanelWithMargin'
import { ImagePlaceholder } from '../components/imagePlaceholder'

export function TemplateSlide10() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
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
                        <h1>Lorem ipsum dolor sit amet</h1>
                        <p>Lorem ipsum dolor sit amet</p>
                    </div>
                    <ImagePlaceholder width={1600} height={1024} margin={4} />
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Заголовок 1</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '2',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Заголовок 2</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '3',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('accent-3').color
                    }}
                >
                    <h2>Заголовок 3</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </div>
                <div
                    css={{
                        gridColumn: '2',
                        gridRow: '4',
                        padding: theme.spacings.half,
                        color: theme.backgrounds.gradient('dark').color
                    }}
                >
                    <h2>Заголовок 4</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
