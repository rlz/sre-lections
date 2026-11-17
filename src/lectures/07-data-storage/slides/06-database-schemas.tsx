import { useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import databaseSchemasIllustration from '../assets/06-database-schemas.jpg'

export function Lecture07DataStorageSlide06DatabaseSchemas() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
            <img
                src={databaseSchemasIllustration}
                alt="Весы сравнивают схему SQL-таблицы с записью в хранилище с гибкой структурой; рядом студент рассматривает оба подхода"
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
