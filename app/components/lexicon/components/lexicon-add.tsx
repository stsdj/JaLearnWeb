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
import { useCategoryStore } from "@/store/categoryStore";
import { toast } from "sonner";
import { useShallow } from 'zustand/react/shallow';
/**
 * 表单验证校验规则
 */
const formSchema = z.object({
    categoryName: z.string().min(1, "请输入名字"),
    categoryType: z.string().min(1, "请输入类型"),
});

type FormValues = z.infer<typeof formSchema>;

interface LexiconAddProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function LexiconAdd({ open, onOpenChange }: LexiconAddProps) {
    const { addCategory, getCategories } = useCategoryStore(useShallow((state) => ({
        addCategory: state.addCategory,
        getCategories: state.getCategories,
    })));


    /**
 * 初始化表单
 */
    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            categoryName: "",
            categoryType: "",
        },
    });

    /**
     * 提交处理函数
     */
    const onSubmit = async (values: FormValues) => {
        try {
            await addCategory({
                categoryName: values.categoryName,
                categoryType: values.categoryType,
            });
            toast.success("词库添加成功");
            form.reset();
            getCategories({ type: "" });
            onOpenChange(false);
        } catch (error) {
            console.error("词库添加失败:", error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="lexicon-add-content">
                <DialogHeader className="px-6 pt-6">
                    <DialogTitle className="lexicon-add-title">
                        新建词库
                    </DialogTitle>
                    <div className="h-px bg-slate-100 dark:bg-slate-800 w-full mt-4" />
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-6 py-4">
                        {/* 名字输入框 */}
                        <FormField
                            control={form.control}
                            name="categoryName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">名字</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入名字 (必填)"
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
                            name="categoryType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="hidden">类型</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="请输入类型 (如: note, test)"
                                            className="lexicon-add-input"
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
