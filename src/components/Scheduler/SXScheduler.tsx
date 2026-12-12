//**********************************
// Page        : Custom SelectBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useMemo } from 'react';

//DevExtreme
import { Scheduler, SchedulerTypes, Editing } from 'devextreme-react/scheduler';

//Types
import { SXSchedulerProps } from '@/components/Scheduler/SXScheduler.d'

const SXScheduler = (props: SXSchedulerProps) => {
    const { dataSource, menuInfo, ...rest } = props;

    const menuMeta = useMemo(() => menuInfo?.[0], [menuInfo]);

    const currentDate = new Date();
    const views: SchedulerTypes.ViewType[] = ['day', 'week', 'month'];

    return (
        <Scheduler
            dataSource={dataSource}

            //너비
            width={'100%'}

            views={views}
            defaultCurrentView="month"
            defaultCurrentDate={currentDate}
            firstDayOfWeek={0}
            startDayHour={6}
            showAllDayPanel={true}
            maxAppointmentsPerCell={'auto'}
            editing={menuMeta && (menuMeta?.NEW_FLAG == '1' || menuMeta?.DEL_FLAG == '1' || menuMeta?.SAVE_FLAG == '1') ? true : false}

            {...rest}
        >
            <Editing
                allowAdding={menuMeta && menuMeta?.NEW_FLAG == '1' ? true : false}
                allowDeleting={menuMeta && menuMeta?.DEL_FLAG == '1' ? true : false}
                allowResizing={menuMeta && menuMeta?.SAVE_FLAG == '1' ? true : false}
                allowDragging={menuMeta && menuMeta?.SAVE_FLAG == '1' ? true : false}
                allowUpdating={menuMeta && menuMeta?.SAVE_FLAG == '1' ? true : false}
            />
        </Scheduler>
    );
}

export default SXScheduler;
