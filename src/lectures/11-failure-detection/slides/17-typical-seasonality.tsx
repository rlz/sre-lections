import { useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import graph from '../assets/17-typical-seasonality.png'

export function Lecture11FailureDetectionSlide17TypicalSeasonality() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={11}>
            <div
                css={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    minHeight: 0,
                    minWidth: 0,
                    padding: 0
                }}
            >
                <img
                    src={graph}
                    alt="Типичная сезонность активности на графике"
                    css={[
                        {
                            display: 'block',
                            width: '100%',
                            height: 'auto',
                            maxHeight: '100%',
                            borderRadius: theme.radius
                        },
                        theme.shadows.low
                    ]}
                />
            </div>
        </LectureContentSlide>
    )
}
