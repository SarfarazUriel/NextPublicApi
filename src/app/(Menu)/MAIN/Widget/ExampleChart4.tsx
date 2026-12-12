export default function ChartScreen() {
    return (
        <div className="section contents4">
            <div className="user-card">
                <div className="user-card__photo">
                    <img src="/image/main/profile.png" alt="프로필 사진" />
                </div>

                <div className="user-card__info">
                    <div className="user-card__name">홍길동 사원</div>
                    <div className="user-card__department">경영기획팀</div>
                </div>

                <ul className="user-card__stats">
                    <li className="user-card__stat">
                        <span className="user-card__label">결재할 문서</span>
                        <span className="user-card__value">0</span>
                    </li>
                    <li className="user-card__stat">
                        <span className="user-card__label">결재된 문서</span>
                        <span className="user-card__value">0</span>
                    </li>
                    <li className="user-card__stat">
                        <span className="user-card__label">받은 메일함</span>
                        <span className="user-card__value user-card__value--highlight">19</span>
                    </li>
                    <li className="user-card__stat">
                        <span className="user-card__label">오늘의 일정</span>
                        <span className="user-card__value">0</span>
                    </li>
                </ul>
            </div>
            
            

            
        </div>
    );
};