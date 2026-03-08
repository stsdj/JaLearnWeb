import { useListenReadStore } from '~/store/listenReadStore';
import { useShallow } from 'zustand/react/shallow';

export function MediaPlayer() {
    const { listenReadDetail } = useListenReadStore(useShallow((state) => ({
        listenReadDetail: state.listenReadDetail,
    })));

    return (
        <div className="media-player-container">
            <div className="flex items-start justify-between">
                <div>
                    <div className="media-player-header-info">
                        <span className="media-player-tag">
                            {listenReadDetail.articleType === 'anime' ? '动漫' : '新闻'}
                        </span>
                        <span className="media-player-episode">
                        </span>
                    </div>
                    {listenReadDetail.title ? (
                        <h2 className="media-player-title">
                            听力练习：{listenReadDetail.title}
                        </h2>
                    ) : (
                        <h2 className="media-player-title">
                            请选择听力
                        </h2>
                    )}
                </div>
            </div>

            <div className="media-player-visual-wrapper group flex flex-col items-center  h-auto">
                {listenReadDetail.videoUrl ? (
                    <video
                        controls
                        src={listenReadDetail.videoUrl}
                        className="w-full h-auto"
                    />
                ) : (
                    <p className="text-center text-muted-foreground">
                    </p>
                )}
            </div>
        </div>
    );
}
