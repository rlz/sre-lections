import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import illustration from '../assets/17-indexes.jpg'

export function Lecture07DataStorageSlide17Indexes() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={17}>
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
                    <h1>Зачем нужны индексы</h1>
                    <p>
                        Индекс помогает находить нужные записи, не просматривая все данные. За ускорение чтения приходится платить: индекс
                        занимает место, а при записи его нужно обновлять.
                    </p>
                </div>
                <img
                    src={illustration}
                    alt="Указатель помогает найти документ и обновляется при добавлении нового"
                    css={[{ height: 'calc(100% - 8px)', width: 'auto', margin: 4, borderRadius: theme.radius - 4 }, theme.shadows.low]}
                />
            </Panel>
        </LectureContentSlide>
    )
}
