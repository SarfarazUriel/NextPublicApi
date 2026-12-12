import ExampleChart1 from '@/app/(Menu)/MAIN/Widget/ExampleChart1'
import ExampleChart2 from '@/app/(Menu)/MAIN/Widget/ExampleChart2'
import ExampleChart3 from '@/app/(Menu)/MAIN/Widget/ExampleChart3'
import ExampleChart4 from '@/app/(Menu)/MAIN/Widget/ExampleChart4'
import ExampleChart5 from '@/app/(Menu)/MAIN/Widget/ExampleChart5'
import ExampleChart6 from '@/app/(Menu)/MAIN/Widget/ExampleChart6'
import ExampleChart7 from '@/app/(Menu)/MAIN/Widget/ExampleChart7'

export {
    ExampleChart1,
    ExampleChart2,
    ExampleChart3,
    ExampleChart4,
    ExampleChart5,
    ExampleChart6,
    ExampleChart7,
}

//위젯 추가팝업 메타데이터 
export const widgetMetaData = [
    {
        key: 'ExampleChart1',
        image: '/image/main/widget/widget_attend.png',
        initW: 2,
        initH: 2,
        isResizable: false
    },
    {
        key: 'ExampleChart2',
        image: '/image/main/widget/widget_board.png',
        initW: 4,
        initH: 2,
        isResizable: false
    },
    {
        key: 'ExampleChart3',
        image: '/image/main/widget/widget_chart.png',
        initW: 4,
        initH: 2,
        isResizable: false
    },
    {
        key: 'ExampleChart4',
        image: '/image/main/widget/widget_info.png',
        initW: 2,
        initH: 3,
        isResizable: false
    },
    {
        key: 'ExampleChart5',
        image: '/image/main/widget/widget_community.png',
        initW: 6,
        initH: 5,
        isResizable: true
    },
    {
        key: 'ExampleChart6',
        image: '/image/main/widget/widget_calendar.png',
        initW: 4,
        initH: 5,
        isResizable: true
    },
    {
        key: 'ExampleChart7',
        image: '/image/main/widget/widget_login.png',
        initW: 2,
        initH: 4,
        isResizable: true
    },


    /*
    {
        key: 'ExampleChart8',
        id: 'widget_payment',
        image: '/image/main/widget/widget_payment.png',
    },
    {
        key: 'ExampleChart9',
        id: 'widget_todoList',
        image: '/image/main/widget/widget_todoList.png',
    },
    {
        key: 'ExampleChart10',
        id: 'widget_mailList',
        image: '/image/main/widget/widget_mailList.png',
    },
    */

    /*
    {
        key: 'ExampleChart11',
        id: 'widget_mailList',
        image: '/image/main/widget/widget_mailList.png',
    },
    {
        key: 'ExampleChart12',
        id: 'widget_mailList',
        image: '/image/main/widget/widget_mailList.png',
    }
    */

];