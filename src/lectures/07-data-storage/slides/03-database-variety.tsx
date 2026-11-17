import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { useSlidesTheme } from 'rlz-web-slides'
import databaseVarietyIllustration from '../assets/03-database-variety.jpg'

export function Lecture07DataStorageSlide03DatabaseVariety() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
            <img
                src={databaseVarietyIllustration}
                alt="Десять типов хранилищ: SQL, NoSQL, NewSQL, Key-Value, полнотекстовый поиск, In Memory, очереди, графовые, документные и иерархические"
                css={[
                    {
                        width: '100%',
                        height: 'auto',
                        borderRadius: theme.radius
                    },
                    theme.shadows.low
                ]}
            />
        </LectureContentSlide>
    )
}
