import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import quorumIllustration from '../assets/25-quorum.jpg'

export function Lecture08ReplicationSlide25Quorum() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={8}>
            <Panel
                css={{
                    display: 'flex',
                    gap: theme.spacings.half,
                    height: '100%',
                    padding: 0
                }}
            >
                <div
                    css={{
                        flex: 1,
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Кворум чтения и записи</h1>
                    <p>N — число копий, W — число подтверждений записи, R — число ответов при чтении.</p>
                    <p>Если R + W &gt; N, множества ответивших узлов пересекаются.</p>
                    <p>Например: N = 3, W = 2, R = 2.</p>
                    <p>Само пересечение ещё не решает все проблемы: нужны правила версий, конфликтов и обработки отказов.</p>
                </div>
                <img
                    src={quorumIllustration}
                    alt="Три сервера: множества чтения и записи пересекаются на среднем сервере"
                    css={{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius, ...theme.shadows.low }}
                />
            </Panel>
        </LectureContentSlide>
    )
}
