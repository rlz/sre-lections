import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import { PanelWithMargin } from '../../../components/PanelWithMargin'

export function Lecture10MonitoringSlide18PromqlErrors() {
    const theme = useSlidesTheme()
    return (
        <LectureContentSlide number={10}>
            <div
                css={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gridTemplateRows: '1.2fr 1fr 1fr',
                    height: '100%',
                    minHeight: 0,
                    padding: 0
                }}
            >
                <Panel css={[{ gridColumn: '1', gridRow: '1 / 4' }, theme.backgrounds.gradient('light')]} />
                <PanelWithMargin margin={4} css={[{ gridColumn: '1', gridRow: '2 / 4' }, theme.backgrounds.gradient('accent-1')]} />
                <PanelWithMargin margin={8} css={[{ gridColumn: '1', gridRow: '3 / 4' }, theme.backgrounds.gradient('accent-2')]} />
                <div css={{ gridColumn: '1', gridRow: '1', padding: theme.spacings.half, display: 'flex', flexDirection: 'column' }}>
                    <h1>Доля ошибок на PromQL</h1>
                    <p
                        css={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textAlign: 'center',
                            fontSize: '1.3em',
                            margin: 0
                        }}
                    >
                        <span>sum(rate(http_requests_total&#123;service="shop", status=~"5.."&#125;[5m])) /</span>
                        <span>sum(rate(http_requests_total&#123;service="shop"&#125;[5m]))</span>
                    </p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '2', padding: theme.spacings.half }}>
                    <p>Делим скорость ответов 5xx на скорость всех ответов за то же окно.</p>
                </div>
                <div css={{ gridColumn: '1', gridRow: '3', padding: theme.spacings.half }}>
                    <p>При отсутствии запросов доля не определена: это нужно учитывать при отображении и оповещении.</p>
                </div>
            </div>
        </LectureContentSlide>
    )
}
