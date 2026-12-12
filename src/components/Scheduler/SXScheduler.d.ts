import { Scheduler } from 'devextreme-react/scheduler';

export type SXSchedulerProps = React.ComponentProps<typeof Scheduler> & {
    dataSource: any[];
    menuInfo?: any[];
}