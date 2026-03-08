import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";
import React, { useState } from 'react';
export function AuthLayout() {
    const [tab, setTab] = useState("login");
    const changeRegisterTab = () => {
        setTab("register");
    }
    const changeLoginTab = () => {
        setTab("login");
    }
    return (
        <div className="auth-page-container">
            {/* Left Section - Visuals */}
            <div className="auth-visual-section">
                {/* Abstract Background Blobs */}
                <div className="auth-blob auth-blob-primary" />
                <div className="auth-blob auth-blob-secondary" />
                <div className="auth-blob auth-blob-accent" />

                {/* Content Container */}
                <div className="relative z-10 flex flex-col gap-8 max-w-xl mx-auto animate-fade-in-up">
                    {/* Decorative Card - IMPORTANT: group class must remain here */}
                    <div className="auth-decorative-card group">
                        {/* Dot Pattern Overlay */}
                        <div className="auth-dot-pattern" />

                        {/* Floating Badges */}
                        <Badge className=" auth-floating-badge bottom-8 left-8 text-primary [animation-duration:3s]" style={{ color: "yellow" }}>
                            おっす
                        </Badge>
                        <Badge className="auth-floating-badge top-8 right-8 text-secondary [animation-duration:4s] [animation-delay:1s]">
                            こんにちは
                        </Badge>
                    </div>

                    {/* Text Content */}
                    <div className="space-y-4 text-center lg:text-left">
                        <h1 className="text-4xl lg:text-5xl font-black tracking-tight text-foreground leading-tight">
                            想学习 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary relative">
                                日语？
                                <span className="absolute bottom-0 left-0 w-full h-3 bg-secondary/30 -z-10 rounded-sm"></span>
                            </span>
                        </h1>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            访问 KanJi，开始您的日语学习之旅！
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Section - Form */}
            <div className="auth-form-section">
                <div className="auth-form-container">
                    <div className="text-center mb-8 lg:hidden">
                        <span className="text-2xl font-black tracking-tight">KanJi</span>
                    </div>

                    <Tabs value={tab} onValueChange={setTab} className="w-full">
                        <TabsList className="auth-tabs-list">
                            <TabsTrigger
                                value="login"
                                className="auth-tabs-trigger"
                            >
                                登录
                            </TabsTrigger>
                            <TabsTrigger
                                value="register"
                                className="auth-tabs-trigger"
                            >
                                注册
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="login" className="mt-0">
                            <Card className="auth-card">
                                <CardHeader className="auth-card-header">
                                    <CardTitle className="text-2xl font-bold">欢迎回来</CardTitle>
                                    <CardDescription className="text-base">
                                        登录您的账户以继续学习
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <LoginForm />
                                </CardContent>
                            </Card>
                            <div className="mt-6 text-center">
                                <p className="text-sm text-muted-foreground">
                                    没有账户? <span onClick={changeRegisterTab} className="text-primary font-bold hover:underline cursor-pointer">立即注册</span>
                                </p>
                            </div>
                        </TabsContent>

                        <TabsContent value="register" className="mt-0">
                            <Card className="auth-card">
                                <CardHeader className="auth-card-header">
                                    <CardTitle className="text-2xl font-bold">创建您的档案</CardTitle>
                                    <CardDescription className="text-base">
                                        今天开始您的语言之旅，永久免费
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <RegisterForm />
                                </CardContent>
                            </Card>
                            <div className="mt-6 text-center">
                                <p className="text-sm text-muted-foreground">
                                    已有账户? <span onClick={changeLoginTab} className="text-primary font-bold hover:underline cursor-pointer">登录</span>
                                </p>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
