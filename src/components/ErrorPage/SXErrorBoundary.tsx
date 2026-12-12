import React from "react";

interface State {
    hasError: boolean;
    errorMessage: string | null;
    errorStack: string | null;
}

export class SXErrorBoundary extends React.Component<React.PropsWithChildren, State> {
    constructor(props: any) {
        super(props);
        this.state = { hasError: false, errorMessage: null, errorStack: null };
    }

    static getDerivedStateFromError(error: any) {
        return { hasError: true, errorMessage: error?.message || String(error), errorStack: error?.stack || null };
    }

    componentDidCatch(error: any, errorInfo: any) {
        this.setState((prev) => ({
            ...prev,
            errorStack: (error.stack || "") + "\n" + errorInfo.componentStack,
        }));
        // 필요시 서버로 로깅 가능
        // console.error(error, errorInfo);
    }

    render() {
        const { hasError, errorMessage, errorStack } = this.state;
        const isDev = process.env.NEXT_PUBLIC_API_MODE_ENV === "development";

        if (hasError) {
            return (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: "calc(100vh - 160px)", // 화면 전체 높이를 기준으로 중앙 정렬
                        // backgroundColor: "#f4f4f5",
                        padding: "20px",
                        maxHeight: "calc(100% - 40px)",
                    }}
                >
                    <div
                        style={{
                            maxWidth: "800px",
                            minHeight: "200px",
                            width: "100%",
                            padding: "30px",
                            backgroundColor: "#fff",
                            borderRadius: "12px",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                            textAlign: "center",
                            overflow: "hidden",
                        }}
                    >
                        <h1 style={{ fontSize: "3rem", color: "#dc3545", margin: 0 }}>
                            500 Server error
                        </h1>
                        <h2 style={{ fontSize: "1.5rem", color: "#343a40", margin: "10px 0" }}>
                            An error occurred while loading the page.
                        </h2>
                        {errorMessage && (
                            <pre
                                style={{
                                    textAlign: "left",
                                    backgroundColor: "#f8f9fa",
                                    borderRadius: "5px",
                                    maxHeight: "400px",
                                    overflowX: "hidden",  // 가로 스크롤 방지
                                    overflowY: "auto",
                                    marginTop: "20px",
                                    fontFamily: "monospace",
                                    fontSize: "0.9rem",
                                    color: "#333",
                                    whiteSpace: "pre-wrap",
                                    wordWrap: "break-word",
                                    overflowWrap: "break-word",
                                }}
                            >
                                <span style={{ fontWeight: "bold" }}>
                                    Exception : {errorMessage}
                                </span>
                                {isDev && (
                                    "\n\nStack trace : \n" + errorStack
                                )}
                            </pre>
                        )}
                    </div>
                </div >
            );
        }

        return this.props.children;
    }
}

export default SXErrorBoundary;