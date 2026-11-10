import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { PanelWithMargin } from '../components/PanelWithMargin'
import { ImagePlaceholder } from '../components/imagePlaceholder'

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
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half
            }}
        >
            {children}
        </div>
    )
}

export function TemplateSlide08() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 3'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 3'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Заголовок слайда</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas mi mauris, luctus facilisis eros ut, porta aliquam
                        lorem. Vestibulum eget sem et libero maximus condimentum id vitae eros.
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Lorem ipsum dolor sit amet</p>
                </TextBlock>
                <ImagePlaceholder
                    width={1024}
                    height={1600}
                    margin={8}
                    css={{ height: 'calc(100% - 16px)', gridColumn: '2', gridRow: '1 / 3' }}
                />
            </div>
        </LectureContentSlide>
    )
}
