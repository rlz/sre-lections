import { useSlidesTheme } from 'rlz-web-slides'

interface ImagePlaceholderProps {
    width: number
    height: number
    margin?: number
    className?: string
}

/**
 * Компонент плейсхолдера изображения.
 * При замене на реальное изображение важно использовать изображение размера переданного через width и height,
 * скругление углов и тень, а так же сохранить CSS стили, задающие размер и расположение изображения.
 *
 * width и height задают соотношение сторон изображения файла изображения, а не его размер на слайде.
 */
export function ImagePlaceholder({ width, height, margin = 0, className }: ImagePlaceholderProps) {
    const theme = useSlidesTheme()

    return (
        <div
            className={className}
            css={[
                {
                    margin, // important for image
                    borderRadius: theme.radius - margin, // important for image
                    aspectRatio: `${width} / ${height}`, // important for image

                    background: '#d8d2f0', // only for placeholder
                    display: 'flex', // only for placeholder
                    alignItems: 'center', // only for placeholder
                    justifyContent: 'center', // only for placeholder
                    textAlign: 'center', // only for placeholder
                    color: theme.colors.textLight // only for placeholder
                },
                theme.shadows.low // important for image
            ]}
        >
            <div>
                Плейсхолдер изображения
                <br />({width}x{height})
            </div>
        </div>
    )
}
