import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'
import illustration from '../assets/02-illustration.jpg'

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

export function Lecture11FailureDetectionSlide02FailureQuestions() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={11}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gridTemplateRows: '3fr 0.7fr',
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
                    <h1>Что нужно узнать о сбое?</h1>
                    <ul>
                        <li>
                            <strong>Вовремя привлечь внимание:</strong> пропуск сбоя опаснее небольшого числа ложных сигналов.
                        </li>
                        <li>
                            <strong>Определить начало и конец сбоя:</strong> измерить длительность и оценить эффект от изменений.
                        </li>
                        <li>
                            <strong>Оценить масштаб:</strong> для статистики и принятия решения о эскалации и привлечении дополнительных
                            ресурсов.
                        </li>
                    </ul>
                </TextBlock>
                <TextBlock gridColumn="1" gridRow="2">
                    <p css={{ marginBottom: 0 }}>Границы и масштаб можно определять вручную, но удобно делать это автоматически.</p>
                </TextBlock>
                <div
                    css={{
                        height: 'calc(100% - 16px)',
                        margin: 8,
                        gridColumn: '2',
                        gridRow: '1 / 3',
                        aspectRatio: '1280 / 1600',
                        contain: 'inline-size'
                    }}
                >
                    <img
                        src={illustration}
                        alt="Начало и конец сбоя, затронутые пользователи и уведомление инженеру"
                        css={[{ height: '100%', width: 'auto', borderRadius: theme.radius - 8 }, theme.shadows.low]}
                    />
                </div>
            </div>
        </LectureContentSlide>
    )
}
