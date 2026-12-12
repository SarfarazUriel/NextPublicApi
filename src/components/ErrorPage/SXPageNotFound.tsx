import React from "react";

interface FallbackProps {
    path?: string;   // 어떤 모듈을 불러오려다 실패했는지
}

const SXPageNotFound: React.FC<FallbackProps> = ({ path }) => {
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
                    404 Error
                </h1>
                <h2
                    style={{ fontSize: "1.5rem", color: "#343a40", margin: "10px 0" }}
                >
                    Page not found
                </h2>
                {path && (
                    <pre
                        style={{
                            textAlign: "center",
                            backgroundColor: "#f8f9fa",
                            borderRadius: "5px",
                            maxHeight: "400px",
                            overflowX: "hidden", // 가로 스크롤 방지
                            overflowY: "auto",
                            marginTop: "20px",
                            fontFamily: "monospace",
                            whiteSpace: "pre-wrap",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                            fontSize: "1rem",
                            color: "#666",
                        }}
                    >
                        Requested module/path: <b>{path}</b>
                    </pre>
                )}
            </div>
        </div>
    );

};

export default SXPageNotFound;