import dynamic from 'next/dynamic';

import { SXPageNotFound } from "@/components/ErrorPage";

const addTabItem = (addTab: Function, itemData: any, params: any) => {
    const relativePath = (`/(Menu)${itemData.MENU_PATH}`).replace(/^\/+/, '');
    const DynamicComponent = dynamic(
        () =>
            import(`@/app/${relativePath}/page`).catch(() => {
                return {
                    default: () => <SXPageNotFound path={relativePath} />
                };
            }),
        { ssr: false }
    );

    addTab({
        id: itemData.MENUID,
        label: itemData.MENUNM,
        content: (props) => <DynamicComponent {...props} menu_id={itemData.MENUID} params={params} />,
        path: relativePath,
        version: itemData.MENUID
    });
}

export default addTabItem;