import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/22-data-locality.jpg'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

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

export function Lecture07DataStorageSlide22DataLocality() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr auto',
                    gridTemplateRows: '1.4fr 1fr 1fr',
                    gap: 0,
                    height: '100%'
                }}
            >
                <Panel
                    css={[
                        {
                            gridColumn: '1 / 4',
                            gridRow: '1 / 4'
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
                <div
                    css={{
                        gridColumn: '1/3',
                        gridRow: '1',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Физическое размещение данных</h1>
                    <p>Локальность помогает читать нужные данные вместе и не трогать остальные</p>
                </div>
                <TextBlock gridColumn="1" gridRow="2">
                    <p>
                        <strong>Строчное хранение</strong>
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="2" textDark>
                    <p>Удобно, когда читают и меняют целую запись</p>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="3">
                    <p>
                        <strong>Колоночное хранение</strong>
                    </p>
                </TextBlock>
                <TextBlock gridColumn="2" gridRow="3" textDark>
                    <p>Удобно, когда считают по нескольким полям многих записей</p>
                </TextBlock>
                <img
                    src={illustration}
                    alt="Одинаковые данные в строках и столбцах: выделены одна строка и один столбец"
                    css={[
                        {
                            height: 'calc(100% - 24px)',
                            width: 'auto',
                            gridColumn: '3',
                            gridRow: '1 / 4',
                            margin: 12,
                            borderRadius: theme.radius - 12
                        },
                        theme.shadows.low
                    ]}
                />
            </div>
        </LectureContentSlide>
    )
}
