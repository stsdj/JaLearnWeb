import {
    Card,
} from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

// Mock Data
const historyItems = [
    { id: 1, source: "猫", target: "Cat / 猫", lang: "日语" },
    { id: 2, source: "おはようございます", target: "Good morning / 早上好", lang: "日语" },
    { id: 3, source: "美味しい", target: "Delicious / 好吃", lang: "日语" },
    { id: 4, source: "火车站怎么走？", target: "How to get to the train station?", lang: "中文" },
    { id: 5, source: "さようなら", target: "Goodbye / 再见", lang: "日语" },
    { id: 6, source: "ありがとう", target: "Thank you / 谢谢", lang: "日语" },
]

export function TranslateHistory() {
    return (
        <aside className="hidden xl:flex w-80 shrink-0 flex-col gap-4 pl-4 border-l border-gray-100 dark:border-gray-800 h-full">
            <div className="flex items-center justify-between px-1">
                <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">最近历史</h3>
                <Button variant="ghost" size="sm" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                    查看全部
                </Button>
            </div>

            <ScrollArea className="flex-1 pr-3 -mr-3">
                <div className="flex flex-col gap-3 pb-4">
                    {historyItems.map((item) => (
                        <Card
                            key={item.id}
                            className="p-4 shadow-sm border-gray-200 hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
                        >
                            <div className="flex justify-between mb-2">
                                <span className="text-xs font-bold text-gray-400 uppercase group-hover:text-indigo-600 transition-colors">
                                    {item.lang}
                                </span>
                                <ArrowRight className="size-4 text-gray-300 group-hover:text-indigo-600 transition-colors" />
                            </div>
                            <p className="font-medium text-gray-900 mb-1 truncate">{item.source}</p>
                            <p className="text-sm text-gray-500 truncate">{item.target}</p>
                        </Card>
                    ))}
                </div>
            </ScrollArea>
        </aside>
    )
}
