import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { ImagePlaceholder } from '../components/imagePlaceholder'

export function TemplateSlide13() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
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
                    <h1>Заголовок слайда</h1>
                </div>
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '3', margin: 4 }, theme.backgrounds.gradient('accent-1')]} />
                <Panel
                    css={[
                        {
                            gridColumn: '2',
                            gridRow: '2 / 4',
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
                    <ImagePlaceholder width={1024} height={800} margin={4} css={{ width: 'calc(100% - 8px)' }} />
                </Panel>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Левый блок</h2>
                    <ul>
                        <li>Короткий пункт</li>
                        <li>Ещё один пункт</li>
                    </ul>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Правый блок</h2>
                    <ul>
                        <li>Короткий пункт</li>
                        <li>Ещё один пункт</li>
                        <li>Дополнительный пункт</li>
                    </ul>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
