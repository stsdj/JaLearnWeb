import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useShadowStore } from "@/store/shadowStore";
import { toast } from "sonner";
import { useShallow } from 'zustand/react/shallow';
import { FileUpload } from "@/components/ui/file-upload";
/**
 * 表单验证校验规则
 */
const formSchema = z.object({
    japaneseText: z.string().min(1, "请输入日文"),
    japaneseFurigana: z.string().optional(),
    chineseTranslation: z.string().optional(),
    file: z.instanceof(File),
});

type FormValues = z.infer<typeof formSchema>;

interface PracticeAddProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** 添加成功后的回调，用于通知父组件切换 tab */
    onSuccess?: () => void;
}

export function PracticeAdd({ open, onOpenChange, onSuccess }: PracticeAddProps) {
    const { addMaterial, getMaterialList } = useShadowStore(useShallow((state) => ({
        addMaterial: state.addMaterial,
        getMaterialList: state.getMaterialList,
    })));


    /**
 * 初始化表单
 */
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            japaneseText: "",
            japaneseFurigana: "",
            chineseTranslation: "",
        },
    });

    /**
     * 提交处理函数
     */
    const onSubmit = async (values: FormValues) => {
        try {
            await addMaterial({
                file: values.file,
                data: {
                    japaneseText: values.japaneseText,
                    japaneseFurigana: values.japaneseFurigana,
                    chineseTranslation: values.chineseTranslation,
                }
            });
            toast.success("影子素材添加成功");
            form.reset();
            onOpenChange(false);
            onSuccess?.();
            getMaterialList({
                pageNum: 1,
                pageSize: 20,
                source: "user",
            });
        } catch (error) {
            console.error("影子素材添加失败:", error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="lexicon-add-content">
                <DialogHeader className="px-6 pt-6">
                    <DialogTitle className="lexicon-add-title">
                        添加影子素材
                    </DialogTitle>
                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full mt-4" />
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-6 py-4">
                        {/* 名字输入框 */}
                        <FormField
                            control={form.control}
                            name="japaneseText"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">名字</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入语句"
                                            className="lexicon-add-input"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-xs ml-2" />
                                </FormItem>
                            )}
                        />
                        {/* 拼读输入框 */}
                        <FormField
                            control={form.control}
                            name="japaneseFurigana"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">名字</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入假名注释(可选)"
                                            className="lexicon-add-input"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-xs ml-2" />
                                </FormItem>
                            )}
                        />
                        {/* 类型输入框 */}
                        <FormField
                            control={form.control}
                            name="chineseTranslation"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">类型</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入翻译(可选)"
                                            className="lexicon-add-input"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-xs ml-2" />
                                </FormItem>
                            )}
                        />
                        {/* 源 */}
                        <FormField
                            control={form.control}
                            name="file"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">源</FormLabel>
                                    <FormControl>
                                        <FileUpload
                                            value={field.value instanceof File ? field.value : null}
                                            onValueChange={field.onChange}
                                            accept={{
                                                "audio/*": [".mp3", ".wav", ".m4a"],
                                                "text/*": [".txt", ".srt", ".vtt", ".lrc"]
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-xs ml-2" />
                                </FormItem>
                            )}
                        />
                        <DialogFooter className="flex flex-row items-center justify-end gap-3 pt-4 sm:justify-end">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => onOpenChange(false)}
                                className="lexicon-add-cancel-btn"
                            >
                                取消
                            </Button>
                            <Button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="lexicon-add-submit-btn"
                            >
                                {form.formState.isSubmitting ? "正在提交..." : "确定"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
