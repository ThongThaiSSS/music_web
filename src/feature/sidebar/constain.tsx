import { AlignEndHorizontal, ChartSpline, Crown, Flame, Home, Play, User } from "lucide-react";

interface MenuItem {
    id: number;
    title: string;
    icon: React.ReactNode;
    url: string;
}

export const SIDEBAR: MenuItem[] = [
    {
        id: 1,
        title: "Trang chủ",
        icon: <Home className='w-6 h-6' />,
        url: "/"
    },
    {
        id: 2,
        title: "Thịnh hành",
        icon: <Flame className='w-6 h-6' />,
        url: "/thinh-hanh",
    },
    {
        id: 3,
        title: "Đề xuất",
        icon: <Play className='w-6 h-6' />,
        url: "/de-xuat",
    },
    {
        id: 4,
        title: "Nghệ sĩ",
        icon: <User className='w-6 h-6' />,
        url: "nghe-si",
    }
]