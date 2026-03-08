import { ListeningList } from '~/components/listen-read/ListeningList';
import { MediaPlayer } from '~/components/listen-read/MediaPlayer';
import { ScriptView } from '~/components/listen-read/ScriptView';
import { useListenReadStore } from '~/store/listenReadStore';
import { useShallow } from 'zustand/shallow';
import { useEffect } from 'react';
export default function ListenReadPage() {
    const { resetDetail } = useListenReadStore(useShallow((state) => ({
        resetDetail: state.resetDetail,
    })));
    useEffect(() => {
        return () => {
            resetDetail();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="listen-read-page">
            <main className="listen-read-main">
                <div className="listen-read-content-wrapper">
                    {/* Left Panel: List */}
                    <div className="listen-read-left-panel">
                        <ListeningList />
                    </div>

                    {/* Right Panel: Player & Script */}
                    <div className="listen-read-right-panel">
                        <MediaPlayer />
                        <ScriptView />
                    </div>
                </div>
            </main>
        </div>
    );
}
