import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import copyCountIllustration from '../assets/09-copy-count.jpg'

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

export function Lecture08ReplicationSlide09CopyCount() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr 1.05fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 4'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 4'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '3'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Сколько нужно копий?</h1>
                    <p>Число копий выбирают по допустимым отказам, нагрузке и стоимости.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Две копии переживают потерю одной, но до восстановления запасных копий больше нет.</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3" textDark>
                    <p css={{ marginBottom: 0 }}>Важно размещать копии так, чтобы один общий сбой не вывел их из строя одновременно.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 24px)',
                        margin: 12,
                        gridColumn: '2',
                        gridRow: '1 / 4',
                        aspectRatio: '1003 / 1568',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={copyCountIllustration}
                        alt="Один сервер вышел из строя, второй хранит оставшуюся копию, а новый сервер готовят к восстановлению"
                        css={{ height: '100%', width: 'auto', borderRadius: theme.radius - 12, ...theme.shadows.low }}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
