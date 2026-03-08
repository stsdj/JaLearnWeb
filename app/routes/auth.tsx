import { AuthLayout } from "~/components/auth/components/auth-layout";

export function meta() {
    return [
        { title: "KanJi - 登录/注册" },
        { name: "description", content: "登录或注册 KanJi 账户" },
    ];
}

export default function AuthPage() {
    return <AuthLayout />;
}
