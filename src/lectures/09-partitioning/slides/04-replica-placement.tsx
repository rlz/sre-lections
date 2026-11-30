import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/04-illustration.jpg'

export function Lecture09PartitioningSlide04ReplicaPlacement() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={9}>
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
                    <h1>Как разместить реплики?</h1>
                    <p>В обоих случаях у каждого шарда две копии. Во втором случае пары узлов для разных шардов различаются.</p>
                </div>
                <img
                    src={illustration}
                    alt="Два способа разместить копии четырёх шардов на четырёх серверах"
                    css={{
                        display: 'block',
                        height: 'calc(100% - 8px)',
                        width: 'auto',
                        margin: 4,
                        borderRadius: theme.radius - 4,
                        ...theme.shadows.low
                    }}
                />
            </Panel>
        </LectureContentSlide>
    )
}
