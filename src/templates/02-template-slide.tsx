import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../components/lecture-content-slide'
import { ImagePlaceholder } from '../components/imagePlaceholder'

export function TemplateSlide02() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <Panel
                css={[
                    {
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        gap: theme.spacings.half,
                        padding: 0
                    },
                    theme.backgrounds.gradient('light')
                ]}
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
                <ImagePlaceholder width={1600} height={480} margin={4} css={{ width: 'calc(100% - 8px)' }} />
            </Panel>
        </LectureContentSlide>
    )
}
