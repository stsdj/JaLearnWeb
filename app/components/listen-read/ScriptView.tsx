import { Card } from '~/components/ui/card';
import { useListenReadStore } from '~/store/listenReadStore';
import { cn } from '~/lib/utils';
import { useShallow } from 'zustand/react/shallow';

export function ScriptView() {
    const { listenReadDetail } = useListenReadStore(useShallow((state) => ({
        listenReadDetail: state.listenReadDetail,
    })));
    return (
        <Card className="script-view-card">
            <div className="script-view-header">
                <h3 className="script-view-title">听力文本</h3>
            </div>
            <div className="flex-1 pr-2 h-[500px] overflow-y-auto">
                <div className="space-y-8">
                    <div className="group">
                        {listenReadDetail.content ? (
                            <p className={cn(
                                "script-view-japanese",
                            )}>
                                {listenReadDetail.content}
                            </p>
                        ) : (
                            <p className="text-center text-muted-foreground">
                                暂无文本
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
}
