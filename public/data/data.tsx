import { StaticImageData } from "next/image";

export interface Music {
    id: number;
    name: string;
    image: string;
    author: string;
    url: string;
}

export const DataMusic: Music[] = [
    {
        id: 1,
        name: "A Little Dream Of Me",
        image: 'https://i.ytimg.com/vi/K06tUOb35DU/maxresdefault.jpg',
        author: "Công Dương",
        url: '/playlist/A_LITTLE_DREAM_OF_ME.mp3'
    },
    {
        id: 2,
        name: "Cảm Ơn Người Đã Thức Cùng Tôi",
        image: 'https://hnm.1cdn.vn/2025/12/18/f65a255838/teaser-poster.jpg',
        author: "Nguyễn Hùng",
        url: '/playlist/Cam_On_Nguoi_Da_Thuc_Cung_Toi.mp3'
    },
    {
        id: 3,
        name: "Giữ Anh Em Cũng Làm Không Xong",
        image: 'https://i.ytimg.com/vi/JgdadbTFP4g/maxresdefault.jpg',
        author: "LyLy",
        url: '/playlist/Giu_Anh_Em_Cung_Lam_Khong_Xong_Lyly.mp3'
    },
    {
        id: 4,
        name: "Hen Lần Sau",
        image: 'https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/5/b/e/3/5be3ddb875f6819a8c2d6dba0e4923c1.jpg',
        author: "MAYDAYS",
        url: '/playlist/HenLanSau.mp3'
    },
    {
        id: 5,
        name: "Căn Gác Mùa Hè",
        image: 'https://i.scdn.co/image/ab67616d00001e026e72067541b2395468579657',
        author: "Phùng Khánh Linh",
        url: '/playlist/CanGacMuaHe.mp3'
    },
    {
        id: 6,
        name: "Em Tạm Đi Vắng Khi Anh Thức Giấc",
        image: 'https://i.scdn.co/image/ab67616d00001e02a849807eefddbac39873a784',
        author: "Phùng Khánh Linh",
        url: '/playlist/EmTamDiVangKhiAnhThucGiac.mp3'
    },
    {
        id: 7,
        name: "Quý Cô Say Xin",
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMNFUIIpq5m8jxXJ3XG_Y3ZDpefO5lNXxrLg&s',
        author: "Work Later",
        url: '/playlist/QuyCoSayXin.mp3'
    },
    {
        id: 8,
        name: "Sabrina Carpenter - Manchild",
        image: 'https://i1.sndcdn.com/artworks-yULWrwzIy5L0B9uD-eECgTg-t500x500.png',
        author: "Sabrina Carpenter",
        url: '/playlist/Sabrina_Carpenter_Manchild.mp3'
    },
    {
        id: 9,
        name: "Và Thế Giới Mất Đi Một Người Cô Đơn",
        image: 'https://i1.sndcdn.com/artworks-xIH8rXF8Etx8cOmS-2GVNDA-t500x500.jpg',
        author: "MIN",
        url: '/playlist/VaTheGioiMatDiMotNguoiCoDon.mp3'
    },
    {
        id: 10,
        name: "VSTRA II",
        image: 'https://ntpmm.com/wp-content/uploads/2025/10/476356301_1165080978322525_1996751164003770640_n.jpg',
        author: "VSTRA",
        url: '/playlist/VSTRA.mp3'
    }
];