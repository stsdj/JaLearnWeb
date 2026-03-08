import * as React from "react"
import {
    Home,
    LogIn,
    LogOut,
    Settings,
    Book,
    Search,
    FolderHeart,
    Keyboard,
    Ear,
    Languages,
    MessageCircle,
    PenTool,
    PersonStanding,
} from "lucide-react"
import { NavLink, useLocation, useNavigate } from "react-router"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useShallow } from "zustand/shallow";
import { useLoginStore } from "@/store/useLoginStore"
import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
// 导航菜单配置
const navMain = [
    {
        title: "学习首页",
        url: "/",
        icon: Home,
    },
    {
        title: "日语学习",
        url: "/studyCatalog",
        icon: Book,
    },
    {
        title: "搜索",
        url: "/search", // 假设的路由，根据图示补充
        icon: Search, // 暂时复用图标
    },
    // {
    //     title: "翻译助手",
    //     url: "/translate", // 假设的路由
    //     icon: Search, // 暂时复用图标
    // },
    {
        title: "词库",
        url: "/lexicon",
        icon: FolderHeart,
    },
    {
        title: "笔记",
        url: "/note", // 假设的路由
        icon: Book,
    },
    {
        title: "日语听读",
        url: "/listenRead",
        icon: Ear,
    },
    {
        title: "影子跟写",
        url: "/shadow",
        icon: Keyboard,
        // badge: "NEW", // 添加 badge 标识
        // badgeColor: "text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 border-none" // 自定义 badge 样式
    },
    {
        title: "翻译助手",
        url: "/translate",
        icon: Languages,
    },
    {
        title: "日语问答",
        url: "/jaChat",
        icon: MessageCircle,
    },
    {
        title: "语法润色",
        url: "/grammarPolish",
        icon: PenTool,
    },
    {
        title: "场景对话",
        url: "/rolePlay",
        icon: PersonStanding,
    }
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const location = useLocation()
    const fromPathRef = useRef<string | null>(
        (location.state as { from?: string } | null)?.from || null
    );
    const navigate = useNavigate()
    const { user, getUserInfo, logout } = useLoginStore(useShallow((state) => ({
        user: state.user,
        getUserInfo: state.getUserInfo,
        logout: state.logout,
    })));
    useEffect(() => {
        if (fromPathRef.current !== '/note') {
            getUserInfo()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // 模拟用户数据（如果未登录）
    const displayUser = {
        username: user?.nickname || "Alex San", // 使用设计图上的名字作为默认/演示
        status: user ? "在线学习中" : "访客模式", // 状态文本
        avatar: user?.avatarUrl || "", // 这里的 placeholder 需替换为实际资源
    }

    return (
        <Sidebar collapsible="icon" className="border-r-0 bg-sidebar" {...props}>
            <SidebarHeader className="h-20 flex items-center justify-center px-6">
                {/* Logo Area */}
                <NavLink to="/" className="flex items-center gap-3 w-full">
                    <div className="flex items-center justify-center size-10 rounded-full bg-sidebar text-white shrink-0 shadow-md">
                        {/* 临时使用 Icon 代替 Logo 图片，如果有实际 Logo 请替换 img */}
                        {/* <Home className="size-6" /> */}
                        <img src="/Logo.png" alt="KanJi" className=" object-cover" />
                    </div>
                    <div className="flex flex-col group-data-[collapsible=icon]:hidden transition-opacity">
                        <span className="font-bold text-xl leading-none tracking-tight text-blue-950">KanJi</span>
                        <span className="text-[0.65rem] font-bold tracking-[0.2em] text-gray-400 uppercase">Japanese</span>
                    </div>
                    {/* 装饰性花朵图标 (可选) */}
                    {/* <div className="ml-auto group-data-[collapsible=icon]:hidden">
                        <Settings className="size-5 text-gray-800" />
                    </div> */}
                </NavLink>
            </SidebarHeader>

            <SidebarContent className="px-4 py-4">
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-2">
                            {navMain.map((item) => {
                                const isActive = location.pathname === item.url || (item.url !== "/" && location.pathname.startsWith(item.url));
                                return (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            asChild
                                            size="lg"
                                            tooltip={item.title}
                                            className={cn(
                                                "rounded-full px-4 py-3 h-auto font-medium transition-all duration-200",
                                                isActive
                                                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 font-bold shadow-sm"
                                                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                                            )}
                                        >
                                            <NavLink to={item.url} className="flex items-center w-full gap-4">
                                                <div className={cn(
                                                    "flex items-center justify-center p-1 rounded-full transition-colors",
                                                    isActive ? "bg-blue-500 text-white shadow-sm" : "bg-transparent"
                                                )}>
                                                    <item.icon className="size-5" />
                                                </div>
                                                <span className="text-sm group-data-[collapsible=icon]:hidden">{item.title}</span>

                                                {/* {item.badge && (
                                                    <Badge variant="outline" className={cn(
                                                        "ml-auto text-[0.65rem] px-1.5 py-0",
                                                        item.badgeColor || "text-sidebar-foreground"
                                                    )}>
                                                        {item.badge}
                                                    </Badge>
                                                )} */}
                                            </NavLink>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="p-4">
                {/* User Profile Card */}
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton
                                    size="lg"
                                    className="rounded-full bg-white border border-gray-100 shadow-sm hover:bg-gray-50 py-3 h-auto px-2 data-[state=open]:bg-gray-100 group-data-[collapsible=icon]:p-2 transition-all"
                                >
                                    <div className="relative">
                                        <Avatar className="h-10 w-10 text-xs border border-white shadow-sm">
                                            <AvatarImage src={displayUser.avatar} alt={displayUser.username} />
                                            <AvatarFallback className="bg-orange-100 text-orange-600">
                                                {displayUser.username.substring(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        {/* 在线状态点 */}
                                        <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-green-500 border-2 border-white"></span>
                                    </div>

                                    <div className="grid flex-1 text-left leading-tight ml-2 group-data-[collapsible=icon]:hidden">
                                        <span className="truncate font-bold text-gray-800 text-sm">{displayUser.username}</span>
                                        <span className="truncate text-xs text-green-600 flex items-center gap-1">
                                            <span className="size-1.5 rounded-full bg-green-500 inline-block"></span>
                                            {displayUser.status}
                                        </span>
                                    </div>
                                    <Settings className="ml-auto size-4 text-gray-400 group-data-[collapsible=icon]:hidden" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className="w-56 rounded-xl shadow-xl border-gray-100"
                                side="bottom"
                                align="end"
                                sideOffset={8}
                            >
                                <DropdownMenuLabel className="p-0 font-normal">
                                    <div className="flex items-center gap-3 px-3 py-2 text-left text-sm bg-gray-50/50">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage src={displayUser.avatar} />
                                            <AvatarFallback>{displayUser.username.substring(0, 2)}</AvatarFallback>
                                        </Avatar>
                                        <div className="grid flex-1 text-left text-sm leading-tight">
                                            <span className="truncate font-semibold text-gray-900">{displayUser.username}</span>
                                            <span className="truncate text-xs text-gray-500">学生用户</span>
                                        </div>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer">
                                    <Settings className="mr-2 size-4 text-gray-500" />
                                    设置
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                {displayUser.username === "Alex San"
                                    ? (
                                        <DropdownMenuItem onClick={() => navigate("/auth")} className="text-blue-600 cursor-pointer">
                                            <LogIn className="mr-2 size-4" />
                                            登录
                                        </DropdownMenuItem>
                                    )
                                    : (
                                        <DropdownMenuItem onClick={() => logout()} className="text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50">
                                            <LogOut className="mr-2 size-4" />
                                            退出登录
                                        </DropdownMenuItem>
                                    )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
