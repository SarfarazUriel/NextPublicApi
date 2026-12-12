import type { NextConfig } from "next";

const nextConfig: NextConfig = {

    //개발서버 랜더링 두번 방지 (추후 삭제 필요)
    reactStrictMode: false,

    //이미지 도메인 허용 설정(추후 변경 필요)
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '8086',
                pathname: '**',
            },
        ],
    },
    //요청 프록시
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: 'http://localhost:8086/:path*',

            },
            {
                source: '/imageFile/:path*',
                destination: 'http://localhost:8086/imageFile/:path*',

            },
        ];
    },
    async redirects() {
        return [
            {
                source: "/404",
                destination: "/",
                permanent: true,
            },
        ];
    },
};

export default nextConfig;



