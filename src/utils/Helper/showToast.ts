import notify from 'devextreme/ui/notify'

export function showToast(message: string, type: 'info' | 'warning' | 'error' | 'success', time: number) {
    notify({
        message: message,
        type: type,
        displayTime: time
    }, {
        position: "bottom center",
        direction: "up-push"
    });
}