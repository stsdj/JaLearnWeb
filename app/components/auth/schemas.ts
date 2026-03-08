import { z } from "zod";

export const LoginSchema = z.object({
    username: z.string().min(1, "用户名不能为空"),
    password: z.string().min(3, "密码至少需要3个字符"),
});

export const RegisterSchema = z.object({
    username: z.string().min(2, "用户名至少需要2个字符"),
    password: z.string().min(3, "密码至少需要3个字符"),
    terms: z.boolean().refine((val) => val === true, {
        message: "您必须同意条款和隐私政策",
    }),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
