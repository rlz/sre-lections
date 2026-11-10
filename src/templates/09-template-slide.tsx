import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { PanelWithMargin } from '../components/PanelWithMargin'

interface TextBlockProps {
    gridColumn: string
    gridRow: string
    margin?: number
    textDark?: boolean
    children: React.ReactNode
}

function TextBlock({ gridColumn, gridRow, margin = 0, textDark, children }: TextBlockProps) {
    const theme = useSlidesTheme()

    return (
        <div
            css={{
                gridColumn,
                gridRow,
                margin,
                color: textDark ? theme.colors.textDark : theme.colors.textLight,
                padding: theme.spacings.half,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
            }}
        >
            {children}
        </div>
    )
}

export function TemplateSlide09() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.05fr 1.1fr',
                    gridTemplateRows: '1.1fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridRow: '1 / 3', gridColumn: '1 / 4' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '2 / 4', gridRow: '2' }, theme.backgrounds.gradient('accent-2')]} />
                <PanelWithMargin margin={12} css={[{ gridColumn: '3', gridRow: '2' }, theme.backgrounds.gradient('accent-3')]} />
                <div
                    css={{
                        gridColumn: '1 / 4',
                        gridRow: '1',
                        padding: theme.spacings.half,
                        margin: 4,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <h1>Lorem ipsum dolor sit amet</h1>
                    <p>
                        Lorem ipsum dolor sit amet
                        <strong>Lorem ipsum dolor sit amet</strong>Lorem ipsum dolor sit amet
                    </p>
                </div>
                <TextBlock gridColumn="1" gridRow="2" margin={8}>
                    <h2>Lorem ipsum dolor sit amet</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" margin={8}>
                    <h2>Lorem ipsum dolor sit amet</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </TextBlock>
                <TextBlock gridColumn="3" gridRow="2" margin={12} textDark>
                    <h2>Lorem ipsum dolor sit amet</h2>
                    <p>Lorem ipsum dolor sit amet</p>
                </TextBlock>
            </div>
        </LectureContentSlide>
    )
}
