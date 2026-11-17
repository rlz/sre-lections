import { Panel, useSlidesTheme } from 'rlz-web-slides'
import { LectureContentSlide } from '../../../components/lecture-content-slide'
import databaseIllustration from '../assets/02-database-btree.jpg'

export function Lecture07DataStorageSlide02WhereToStore() {
    const theme = useSlidesTheme()

    return (
        <LectureContentSlide number={7}>
            <Panel
                css={{
                    height: '100%',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr 1fr',
                    gridTemplateRows: 'minmax(0, 0.3fr) minmax(0, 0.2fr) minmax(0, 1fr)',
                    padding: 0
                }}
            >
                <div css={{ gridColumn: '1 / 4', gridRow: '1', padding: theme.spacings.half }}>
                    <h1>Где хранить данные?</h1>
                </div>
                <Panel css={[{ gridColumn: '1 / 4', gridRow: '3', margin: 4 }, theme.backgrounds.gradient('accent-1')]} />
                <Panel
                    css={[
                        {
                            gridColumn: '2',
                            gridRow: '2 / 4',
                            padding: 0,
                            margin: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            color: theme.colors.textLight
                        },
                        theme.backgrounds.gradient('dark')
                    ]}
                >
                    <h2 css={{ flex: 1, padding: theme.spacings.half }}>Базы данных</h2>
                    <img
                        src={databaseIllustration}
                        alt="Разрез базы данных: B-tree направляет запросы к страницам данных"
                        css={[
                            {
                                width: 'calc(100% - 8px)',
                                height: 'auto',
                                margin: 4,
                                borderRadius: theme.radius - 4
                            },
                            theme.shadows.low
                        ]}
                    />
                </Panel>
                <div
                    css={{
                        gridColumn: '1',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>Обычное хранение</h2>
                    <ul>
                        <li>В памяти приложения</li>
                        <li>В файловой системе</li>
                    </ul>
                </div>
                <div
                    css={{
                        gridColumn: '3',
                        gridRow: '3',
                        padding: theme.spacings.half
                    }}
                >
                    <h2>И другие места</h2>
                    <ul>
                        <li>Очереди</li>
                        <li>Резервные копии</li>
                        <li>Устройства пользователей</li>
                        <li>Системы партнёров</li>
                        <li>Журналы</li>
                    </ul>
                </div>
            </Panel>
        </LectureContentSlide>
    )
}
