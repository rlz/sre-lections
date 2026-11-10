import { Panel, useSlidesTheme } from 'rlz-web-slides'

interface PanelWithMarginProps extends React.ComponentProps<typeof Panel> {
    margin?: number
}

export function PanelWithMargin({ margin = 0, children, ...props }: PanelWithMarginProps) {
    const theme = useSlidesTheme()

    return (
        <Panel
            css={{
                margin: margin,
                borderRadius: theme.radius - margin,
                padding: 0,
                minHeight: 0
            }}
            {...props}
        >
            {children}
        </Panel>
    )
}
