import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { ImagePlaceholder } from '../components/imagePlaceholder'

export function TemplateSlide15() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <Panel
                css={{
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr 1fr',
                    gridTemplateRows: 'minmax(0, 0.6fr) minmax(0, 0.3fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)',
                    padding: 0
                }}
            >
                <div css={{ gridColumn: '1 / 4', gridRow: '1', padding: theme.spacings.half }}>
                    <h1>Заголовок слайда</h1>
                </div>
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '3', margin: 4 }, theme.backgrounds.gradient('accent-1')]} />
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '4', margin: 4 }, theme.backgrounds.gradient('accent-2')]} />
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '5', margin: 4 }, theme.backgrounds.gradient('accent-3')]} />
                <Panel
                    css={[
                        {
                            gridColumn: '2',
                            gridRow: '2 / 6',
                            padding: 0,
                            margin: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            color: theme.colors.textLight
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                >
                    <h2 css={{ flex: 1, padding: theme.spacings.half }}>Центральный блок</h2>
                    <ImagePlaceholder width={1024} height={960} margin={4} css={{ width: 'calc(100% - 8px)' }} />
                </Panel>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Левый верхний</h2>
                    <p>Пояснительный текст</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Правый верхний</h2>
                    <p>Пояснительный текст</p>
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '4',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Левый средний</h2>
                    <p>Пояснительный текст</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '4',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Правый средний</h2>
                    <p>Пояснительный текст</p>
                </div>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '5',
                        padding: theme.spacings.half,
                        color: theme.colors.textDark
                    }}
                >
                    <h2>Левый нижний</h2>
                    <p>Пояснительный текст</p>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '5',
                        padding: theme.spacings.half,
                        color: theme.colors.textDark
                    }}
                >
                    <h2>Правый нижний</h2>
                    <p>Пояснительный текст</p>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
