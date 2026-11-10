import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { ImagePlaceholder } from '../components/imagePlaceholder'

export function TemplateSlide01() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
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
                    <h1>Заголовок слайда</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas mi mauris, luctus facilisis eros ut, porta aliquam
                        lorem. Vestibulum eget sem et libero maximus condimentum id vitae eros.
                    </p>
                </div>
                <ImagePlaceholder width={1280} height={1120} margin={4} css={{ height: 'calc(100% - 8px)' }} />
            </Panel>
        </LectureContentSlide>
    )
}
