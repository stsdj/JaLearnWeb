import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema, type LoginInput } from "../schemas";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "~/components/ui/form";
import { User, Lock } from "lucide-react";
import { useLoginStore } from "~/store/useLoginStore";
import { useNavigate } from "react-router";
export function LoginForm() {
    const form = useForm<LoginInput>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });
    const navigate = useNavigate();
    const { login, isLoading, error } = useLoginStore();
    async function onSubmit(data: LoginInput) {
        try {
            await login(data)
            navigate("/");
        } catch (error) {
            console.error('登录失败:', error);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="ml-1 font-bold text-gray-700 dark:text-gray-300">
                                用户名
                            </FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                                    </div>
                                    <Input
                                        placeholder="请输入用户名"
                                        className="pl-12 py-6 rounded-2xl bg-gray-50 dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 focus-visible:ring-primary"
                                        {...field}
                                    />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="ml-1 font-bold text-gray-700 dark:text-gray-300">
                                密码
                            </FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                                    </div>
                                    <Input
                                        type="password"
                                        placeholder="请输入密码"
                                        className="pl-12 py-6 rounded-2xl bg-gray-50 dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 focus-visible:ring-primary"
                                        {...field}
                                    />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button
                    type="submit"
                    className="w-full py-6 text-lg font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                    disabled={isLoading} // 如果正在加载，就禁用
                >
                    {isLoading ? "登录中..." : "登录"}
                </Button>
                {error && (
                    <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg">
                        {error}
                    </div>
                )}
            </form>
        </Form>
    );
}
