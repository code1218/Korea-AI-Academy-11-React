import "./memberdetail.css";

const MODE_TITLE = {
    view: "회원 상세",
    register: "회원 등록",
    modify: "회원 수정",
    delete: "회원 삭제",
};

const MODE_GUIDE = {
    view: "아래 버튼으로 작업을 시작하세요.",
    register: "내용을 입력하고 확인을 누르세요.",
    modify: "왼쪽 목록에서 회원을 1명 선택하세요.",
    delete: "왼쪽 목록에서 삭제할 회원을 체크하세요.",
};

function MemberDetail({ mode, form, setForm, disabled, onChangeMode, onConfirm, onCancel }) {

    // text, select, radio, checkbox 를 함수 하나로 처리
    // checkbox 는 value 가 아니라 checked 를 써야 한다!
    const handleFormOnChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    const isView = mode === "view";

    return <aside className="member-detail">
        <div className="detail-header">
            <h2>{MODE_TITLE[mode]}</h2>
            <p>{MODE_GUIDE[mode]}</p>
        </div>

        <fieldset className="detail-form" disabled={disabled}>
            <label>
                <span className="required">아이디</span>
                <input type="text" name="memberId" value={form.memberId} onChange={handleFormOnChange} />
            </label>
            <label>
                <span className="required">이름</span>
                <input type="text" name="name" value={form.name} onChange={handleFormOnChange} />
            </label>
            <div className="row">
                <span>성별</span>
                <label className="inline">
                    <input type="radio" name="gender" value="M" checked={form.gender === "M"} onChange={handleFormOnChange} /> 남
                </label>
                <label className="inline">
                    <input type="radio" name="gender" value="F" checked={form.gender === "F"} onChange={handleFormOnChange} /> 여
                </label>
            </div>
            <label>
                <span className="required">등급</span>
                <select name="grade" value={form.grade} onChange={handleFormOnChange}>
                    <option value="">선택</option>
                    <option value="일반">일반</option>
                    <option value="실버">실버</option>
                    <option value="골드">골드</option>
                    <option value="VIP">VIP</option>
                </select>
            </label>
            <label>
                <span>연락처</span>
                <input type="text" name="phone" placeholder="010-0000-0000" value={form.phone} onChange={handleFormOnChange} />
            </label>
            <label>
                <span>가입일</span>
                <input type="date" name="joinDate" value={form.joinDate} onChange={handleFormOnChange} />
            </label>
            <div className="row">
                <span>문자수신</span>
                <label className="inline">
                    <input type="checkbox" name="sms" checked={form.sms} onChange={handleFormOnChange} /> 마케팅 문자 수신 동의
                </label>
            </div>
        </fieldset>

        <div className="detail-buttons">
            <div>
                <button className="btn-register" disabled={!isView} onClick={() => onChangeMode("register")}>등록</button>
                <button className="btn-modify" disabled={!isView} onClick={() => onChangeMode("modify")}>수정</button>
                <button className="btn-delete" disabled={!isView} onClick={() => onChangeMode("delete")}>삭제</button>
            </div>
            <div>
                <button className="btn-confirm" disabled={isView} onClick={onConfirm}>확인</button>
                <button className="btn-cancel" disabled={isView} onClick={onCancel}>취소</button>
            </div>
        </div>
    </aside>
}

export default MemberDetail;
