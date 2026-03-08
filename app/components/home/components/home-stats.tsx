import { Mic, Bookmark, Quote, NotebookPen } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface StatsCardProps {
    icon: React.ElementType;
    iconColor: string;
    iconBg: string;
    value: string;
    label: string;
}

function StatsCard({ icon: Icon, iconColor, iconBg, value, label }: StatsCardProps) {
    return (
        <Card className="home-stat-card group">
            <div className={`home-stat-icon-wrapper group-hover:text-white ${iconBg} ${iconColor}`}>
                <Icon className="size-6" />
            </div>
            <div>
                <p className="home-stat-value">{value}</p>
                <p className="home-stat-label">{label}</p>
            </div>
        </Card>
    );
}

export function HomeStats() {
    return (
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            <StatsCard
                icon={Mic}
                iconColor="text-chart-1"
                iconBg="bg-chart-1/10"
                value="92.5"
                label="平均分"
            />
            <StatsCard
                icon={Bookmark}
                iconColor="text-chart-2"
                iconBg="bg-chart-2/10"
                value="12"
                label="词库单词"
            />
            <StatsCard
                icon={Quote}
                iconColor="text-chart-3"
                iconBg="bg-chart-3/10"
                value="5"
                label="例句库"
            />
            <StatsCard
                icon={NotebookPen}
                iconColor="text-chart-4"
                iconBg="bg-chart-4/10"
                value="8"
                label="创建笔记"
            />
        </section>
    );
}