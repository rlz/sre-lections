import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { ImagePlaceholder } from '../components/imagePlaceholder'
import { PanelWithMargin } from '../components/PanelWithMargin'

interface TextBlockProps {
    gridColumn: string
    gridRow: string
    textDark?: boolean
    children: React.ReactNode
}

function TextBlock({ gridColumn, gridRow, textDark, children }: TextBlockProps) {
    const theme = useSlidesTheme()

    return (
        <div
            css={{
                gridColumn,
                gridRow,
                display: 'flex',
                alignItems: 'center',
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half
            }}
        >
            {children}
        </div>
    )
}

export function TemplateSlide03() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gridTemplateRows: '1.4fr 1fr 1fr 1fr',
                    gap: 0,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '1 / 5'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '2'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '2'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '4'
                        },
                        theme.backgrounds.gradient('accent-3')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '2 / 4',
                            gridRow: '4'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <div
                    css={{
                        gridColumn: '1/3',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Заголовок слайда</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas mi mauris, luctus facilisis eros ut, porta aliquam
                        lorem. Vestibulum eget sem et libero maximus condimentum id vitae eros.
                    </p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p>
                        <strong>Верхний левый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <p>
                        <strong>Верхний правый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p>
                        <strong>Средний левый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="3" textDark>
                    <p>
                        <strong>Средний правый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="4" textDark>
                    <p>
                        <strong>Нижний левый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="4" textDark>
                    <p>
                        <strong>Нижний правый</strong>
                        <br />
                        Lorem ipsum dolor sit amet
                    </p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '3',
                        gridRow: '1 / 5',
                        aspectRatio: '1024 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    {/* При замене оставьте контейнер и задайте изображению height: '100%', width: 'auto'. */}
                    <ImagePlaceholder width={1024} height={1600} css={{ height: '100%', borderRadius: theme.radius - 12 }} />
                </div>
            </div>
        </LectureContentSlide>
    )
}
