export default function WidgetWrapper({ children, isEditable, onClose }) {
    return (
        <div className="widget-container scroll-hidden">
            <div className="mark">
                {isEditable && (
                    <div onClick={onClose} style={{ cursor: 'pointer' }}>
                        <img src="/image/main/card_cancel.png" alt="닫기" />
                    </div>
                )}
            </div>

            <div className="draggable">
                {children}
            </div>
        </div>
    );
}
