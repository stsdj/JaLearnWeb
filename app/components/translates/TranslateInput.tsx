import * as React from "react"
import {
    Card,
} from "@/components/ui/card"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { FileUpload } from "@/components/ui/file-upload";
import {
    Image as ImageIcon,
    ClipboardPaste,
    X,
    Keyboard
} from "lucide-react"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import "@/styles/modules/translates.css"

interface TranslateInputProps {
    value: string;
    file: File | null;
    onChange: (value: string) => void;
    onTabChange: (value: string) => void;
    onFileChange: (file: File | null) => void;
    onClear: () => void;
}

export function TranslateInput({ value, file, onChange, onTabChange, onFileChange, onClear }: TranslateInputProps) {
    // 模拟粘贴功能

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            onChange(value + text);
        } catch (err) {
            console.error("Failed to paste:", err);
        }
    };

    return (
        <Card className="flex flex-col h-full shadow-sm border-gray-200 group focus-within:ring-2 ring-indigo-500/30 transition-all duration-300">
            <Tabs defaultValue="text" onValueChange={onTabChange} className="w-full h-full flex flex-col">
                <div className="border-b border-gray-100 dark:border-gray-800">
                    <TabsList className="bg-transparent p-0 h-auto w-full justify-start rounded-none">
                        <TabsTrigger
                            value="text"
                            className="rounded-none border-b-[3px] border-transparent data-[state=active]:border-indigo-600 data-[state=active]:text-indigo-600 data-[state=active]:shadow-none px-6 py-3 gap-2"
                        >
                            <Keyboard className="size-5" />
                            <span className="font-bold tracking-wide">文本</span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="image"
                            className="rounded-none border-b-[3px] border-transparent data-[state=active]:border-indigo-600 data-[state=active]:text-indigo-600 data-[state=active]:shadow-none px-6 py-3 gap-2"
                        >
                            <ImageIcon className="size-5" />
                            <span className="font-bold tracking-wide">图片</span>
                        </TabsTrigger>
                    </TabsList>
                </div>

                <div className="flex-1 flex flex-col relative h-full">
                    <TabsContent value="text" className="flex-1 p-0 m-0 h-full flex flex-col data-[state=inactive]:hidden">
                        <div className="flex-1 p-6">
                            <Textarea
                                className="translate-textarea w-full h-full min-h-[160px] bg-transparent"
                                placeholder="在此输入日语文本..."
                                value={value}
                                onChange={(e) => onChange(e.target.value)}
                            />
                        </div>

                        <div className="px-6 py-4 flex justify-between items-center text-gray-400 border-t border-transparent">
                            <div className="flex gap-2">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="ghost" size="icon" className="hover:text-indigo-600 hover:bg-indigo-50 rounded-full" onClick={handlePaste}>
                                                <ClipboardPaste className="size-5" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>粘贴文本</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>

                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="ghost" size="icon" className="hover:text-indigo-600 hover:bg-indigo-50 rounded-full" onClick={onClear}>
                                                <X className="size-5" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>清除内容</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                            <span className="text-xs font-bold tracking-wider">{value.length} / 1000</span>
                        </div>
                    </TabsContent>

                    <TabsContent value="image" className="flex-1 p-0 m-0 data-[state=inactive]:hidden flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4 text-gray-400">
                            <img src={file ? URL.createObjectURL(file) : ""} alt="" />
                            <FileUpload
                                value={file}
                                onValueChange={onFileChange}
                                accept={{
                                    "image/*": [".png", ".jpg", ".jpeg", ".webp"],
                                }}
                            />
                        </div>
                    </TabsContent>
                </div>
            </Tabs>
        </Card>
    )
}
