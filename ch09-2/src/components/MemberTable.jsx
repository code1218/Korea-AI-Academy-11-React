import "./membertable.css";

// 등급별 배지 색상 (객체로 값 찾기)
const GRADE_CLASS = {
    "일반": "normal",
    "실버": "silver",
    "골드": "gold",
    "VIP": "vip",
};

function MemberTable({ mode, members, totalCount, checkedIds, onCheck, onCheckAll }) {

    const isCheckable = mode === "modify" || mode === "delete";
    const isAllChecked = members.length > 0 && members.every(member => checkedIds.includes(member.id));

    // 문자 수신 동의 인원 → filter + length
    const smsCount = members.filter(member => member.sms).length;

    const handleRowOnClick = (rowId) => {
        if (!isCheckable) {
            return;
        }
        onCheck(rowId);
    }

    return <section className="member-table">
        <div className="table-info">
            <span>
                조회 <b>{members.length}</b>명 / 전체 {totalCount}명
                {mode === "delete" && <> · 선택 <b>{checkedIds.length}</b>명</>}
            </span>
            <span>문자 수신 동의 <b>{smsCount}</b>명</span>
        </div>
        <div className={`table-wrap ${isCheckable ? "checkable" : ""}`}>
            <table>
                <thead>
                    <tr>
                        <th className="check">
                            <input
                                type="checkbox"
                                disabled={mode !== "delete"}
                                checked={mode === "delete" && isAllChecked}
                                onChange={onCheckAll}
                            />
                        </th>
                        <th>아이디</th>
                        <th>이름</th>
                        <th>성별</th>
                        <th>등급</th>
                        <th>연락처</th>
                        <th>가입일</th>
                        <th>문자수신</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        members.length === 0
                            ? <tr>
                                <td colSpan={8} className="empty">조회된 회원이 없습니다.</td>
                            </tr>
                            : members.map(member => {
                                const isChecked = checkedIds.includes(member.id);
                                return <tr
                                    key={member.id}
                                    className={isChecked ? "selected" : ""}
                                    onClick={() => handleRowOnClick(member.id)}
                                >
                                    <td className="check">
                                        <input
                                            type="checkbox"
                                            disabled={!isCheckable}
                                            checked={isChecked}
                                            onChange={() => onCheck(member.id)}
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                    </td>
                                    <td>{member.memberId}</td>
                                    <td>{member.name}</td>
                                    <td>{member.gender === "M" ? "남" : "여"}</td>
                                    <td><span className={`badge ${GRADE_CLASS[member.grade]}`}>{member.grade}</span></td>
                                    <td>{member.phone}</td>
                                    <td>{member.joinDate}</td>
                                    <td>{member.sms ? "동의" : "거부"}</td>
                                </tr>
                            })
                    }
                </tbody>
            </table>
        </div>
    </section>
}

export default MemberTable;
