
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
import { toast } from "sonner";

/**
 * 表单验证校验规则
 */
const formSchema = z.object({
    noteName: z.string().min(1, "请输入笔记名称"),
    noteType: z.string().min(1, "请输入类型"),
});

type FormValues = z.infer<typeof formSchema>;

interface NoteAddProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function NoteAdd({ open, onOpenChange }: NoteAddProps) {
    /**
     * 初始化表单
     */
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            noteName: "",
            noteType: "",
        },
    });

    /**
     * 提交处理函数 (仅 UI 演示)
     */
    const onSubmit = async (values: FormValues) => {
        try {
            console.log("提交值:", values);
            toast.success("笔记添加演示成功");
            form.reset();
            onOpenChange(false);
        } catch (error) {
            console.error("笔记添加失败:", error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="note-add-content">
                <DialogHeader className="px-6 pt-6">
                    <DialogTitle className="note-add-title">
                        新建笔记
                    </DialogTitle>
                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full mt-4" />
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-6 py-4">
                        {/* 名字输入框 */}
                        <FormField
                            control={form.control}
                            name="noteName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">名称</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入笔记名称 (必填)"
                                            className="note-add-input"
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
                            name="noteType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">类型</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入类型 (如: 语法, 随笔)"
                                            className="note-add-input"
                                            {...field}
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
                                className="note-add-cancel-btn"
                            >
                                取消
                            </Button>
                            <Button
                                type="submit"
                                disabled={form.formState.isSubmitting}
                                className="note-add-submit-btn"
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
