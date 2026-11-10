import { Panel, useSlidesTheme } from 'rlz-web-slides'

import { LectureContentSlide } from '../components/lecture-content-slide'

export function TemplateSlide12() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={0} headerRight="Шаблон">
            <div
                css={{
                    display: 'grid',
                    height: '100%',
                    gridTemplateColumns: '1fr 1fr',
                    gridTemplateRows: '2fr 1fr 1fr'
                }}
            >
                <Panel css={{ gridRow: '1 / 4', gridColumn: '1 / 3' }} />
                <Panel css={[{ gridRow: '2 / 4', gridColumn: '1 / 3', margin: 4 }, theme.backgrounds.gradient('neutral')]} />
                <div
                    css={{
                        gridRow: '1',
                        gridColumn: '1 / 3',
                        padding: theme.spacings.half
                    }}
                >
                    <h1>Заголовок слайда</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas mi mauris, luctus facilisis eros ut, porta aliquam
                        lorem. Vestibulum eget sem et libero maximus condimentum id vitae eros.
                    </p>
                </div>
                <div
                    css={{
                        gridRow: '2',
                        gridColumn: '1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: theme.spacings.half,
                        color: theme.colors.textLight,
                        margin: 8
                    }}
                >
                    Lorem ipsum dolor sit amet
                </div>
                <Panel
                    css={[
                        {
                            gridRow: '2',
                            gridColumn: '2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: 8
                        },
                        theme.backgrounds.gradient('accent-1')
                    ]}
                >
                    Lorem ipsum dolor sit amet
                </Panel>
                <Panel
                    css={[
                        {
                            gridRow: '3',
                            gridColumn: '1',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: 8
                        },
                        theme.backgrounds.gradient('accent-2')
                    ]}
                >
                    Lorem ipsum dolor sit amet
                </Panel>
                <div
                    css={{
                        gridRow: '3',
                        gridColumn: '2',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: theme.spacings.half,
                        color: theme.colors.textLight,
                        margin: 8
                    }}
                >
                    Lorem ipsum dolor sit amet
                </div>
            </div>
        </LectureContentSlide>
    )
}
