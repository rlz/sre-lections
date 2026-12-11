import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/12-illustration.jpg'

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

export function Lecture12AlertingSlide12Escalation() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={12} headerRight="Алертирование">
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '1.6fr 1fr 1.05fr 1.15fr',
                    columnGap: theme.spacing,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '1 / 5'
                        },
                        theme.backgrounds.gradient('light')
                    ]}
                />
                <PanelWithMargin
                    margin={4}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '2 / 5'
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                />
                <PanelWithMargin
                    margin={8}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '3 / 5'
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                />
                <PanelWithMargin
                    margin={12}
                    css={[
                        {
                            gridColumn: '1 / 3',
                            gridRow: '4 / 5'
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                />
                <TextBlock gridColumn="1" gridRow="1">
                    <h1>Если ответа нет — эскалируем</h1>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>
                        Если дежурный не подтвердил алерт за установленное время, система вызывает следующего ответственного.
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p css={{ marginBottom: 0 }}>
                        Например: основной дежурный → второй дежурный → команда → резервная круглосуточная поддержка.
                    </p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="4" textDark>
                    <p css={{ marginBottom: 0 }}>
                        Порядок и интервалы эскалации должны быть известны команде и соответствовать срочности сигнала.
                    </p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 32px)',
                        margin: 16,
                        gridColumn: '2',
                        gridRow: '1 / 5',
                        aspectRatio: '1003 / 1568',
                        contain: 'inline-size'
                    }}
                >
                    {/* При замене оставьте контейнер и задайте изображению height: '100%', width: 'auto'. */}
                    <img
                        src={illustration}
                        alt="Без ответа вызов спустя некоторое время переходит следующему дежурному"
                        css={[{ height: '100%', width: 'auto', borderRadius: theme.radius - 16 }, theme.shadows.low]}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
