import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import SearchBar from "./components/SearchBar";
import MemberTable from "./components/MemberTable";
import MemberDetail from "./components/MemberDetail";

// 상세 입력폼의 빈 상태
const EMPTY_FORM = {
    memberId: "",
    name: "",
    gender: "M",      // radio: "M" | "F"
    grade: "",
    phone: "",
    joinDate: "",
    sms: false,       // checkbox: true | false
};

// 조회 조건의 빈 상태
const EMPTY_SEARCH = {
    name: "",
    grade: "",        // "" = 전체
};

// 화면 모드
// "view"     : 조회 (기본) - 입력 불가, 체크 불가
// "register" : 등록 중   - 입력 가능
// "modify"   : 수정 중   - 테이블 단건 선택 → 입력 가능
// "delete"   : 삭제 중   - 테이블 다건 체크
function App() {
    // 1. 회원 배열 상태
    const [memberObj, setMemberObj] = useState({
        lastId: 5,
        members: [
            { id: 1, memberId: "hong01", name: "홍길동", gender: "M", grade: "VIP", phone: "010-1234-5678", joinDate: "2023-02-14", sms: true },
            { id: 2, memberId: "kim_yj", name: "김유진", gender: "F", grade: "골드", phone: "010-2222-3333", joinDate: "2024-05-03", sms: false },
            { id: 3, memberId: "lee77", name: "이도현", gender: "M", grade: "일반", phone: "010-7777-8888", joinDate: "2025-09-21", sms: true },
            { id: 4, memberId: "park_sa", name: "박서아", gender: "F", grade: "실버", phone: "010-4545-1212", joinDate: "2025-11-30", sms: true },
            { id: 5, memberId: "choi9", name: "최민준", gender: "M", grade: "골드", phone: "010-9090-1010", joinDate: "2026-03-08", sms: false },
        ],
    });

    // 2. 현재 모드
    const [mode, setMode] = useState("view");

    // 3. 상세 입력폼
    const [form, setForm] = useState(EMPTY_FORM);

    // 4. 테이블에서 체크한 id 배열
    const [checkedIds, setCheckedIds] = useState([]);

    // 5. 조회 조건 (입력 중인 값 / 실제 적용된 값)
    const [searchForm, setSearchForm] = useState(EMPTY_SEARCH);
    const [searchCond, setSearchCond] = useState(EMPTY_SEARCH);

    // 화면에 보여줄 배열: 이름 포함 AND 등급 일치(전체면 통과)
    const filteredMembers = memberObj.members.filter(member =>
        member.name.includes(searchCond.name) &&
        (searchCond.grade === "" || member.grade === searchCond.grade)
    );

    const isFormEnabled = mode === "register" || (mode === "modify" && checkedIds.length === 1);

    const resetAll = () => {
        setMode("view");
        setForm(EMPTY_FORM);
        setCheckedIds([]);
    }

    // ───────── 모드 전환 ─────────
    const changeMode = (nextMode) => {
        resetAll();
        setMode(nextMode);
    }

    // ───────── 확인 처리 ─────────
    const isFormValid = () => {
        if (!form.memberId.trim() || !form.name.trim() || !form.grade) {
            alert("아이디, 이름, 등급은 필수 입력입니다.");
            return false;
        }
        return true;
    }

    const formToMember = () => ({
        ...form,
        memberId: form.memberId.trim(),
        name: form.name.trim(),
    });

    // [등록] 아이디 중복 검사(some) → 배열 뒤에 추가(spread)
    const registerMember = () => {
        if (!isFormValid()) {
            return;
        }
        if (memberObj.members.some(member => member.memberId === form.memberId.trim())) {
            alert("이미 사용 중인 아이디입니다.");
            return;
        }

        setMemberObj((prev) => ({
            lastId: prev.lastId + 1,
            members: [...prev.members, {
                id: prev.lastId + 1,
                ...formToMember(),
            }],
        }));

        resetAll();
    }

    // [수정] 선택한 회원만 교체(map)
    const modifyMember = () => {
        if (checkedIds.length === 0) {
            alert("수정할 회원을 선택하세요.");
            return;
        }
        if (!isFormValid()) {
            return;
        }

        const targetId = checkedIds[0];

        if (memberObj.members.some(member => member.id !== targetId && member.memberId === form.memberId.trim())) {
            alert("이미 사용 중인 아이디입니다.");
            return;
        }

        setMemberObj((prev) => ({
            ...prev,
            members: prev.members.map(member =>
                member.id === targetId
                    ? { ...member, ...formToMember() }
                    : member
            ),
        }));

        resetAll();
    }

    // [삭제] 체크된 회원 빼기(filter + includes)
    const deleteMembers = () => {
        if (checkedIds.length === 0) {
            alert("삭제할 회원을 체크하세요.");
            return;
        }
        if (!confirm(`${checkedIds.length}명을 삭제하시겠습니까?`)) {
            return;
        }

        setMemberObj((prev) => ({
            ...prev,
            members: prev.members.filter(member => !checkedIds.includes(member.id)),
        }));

        resetAll();
    }

    const handleConfirmOnClick = () => {
        if (mode === "register") {
            registerMember();
        } else if (mode === "modify") {
            modifyMember();
        } else if (mode === "delete") {
            deleteMembers();
        }
    }

    // ───────── 조회 ─────────
    const handleSearchOnClick = () => {
        setSearchCond({
            name: searchForm.name.trim(),
            grade: searchForm.grade,
        });
        setCheckedIds([]);
    }

    const handleSearchResetOnClick = () => {
        setSearchForm(EMPTY_SEARCH);
        setSearchCond(EMPTY_SEARCH);
    }

    // ───────── 테이블 체크 ─────────
    const handleCheckOnChange = (rowId) => {
        if (mode === "modify") {
            if (checkedIds.includes(rowId)) {
                setCheckedIds([]);
                setForm(EMPTY_FORM);
                return;
            }
            const { id, ...rest } = memberObj.members.find(member => member.id === rowId);
            setCheckedIds([id]);
            setForm(rest);
        }

        if (mode === "delete") {
            setCheckedIds((prev) =>
                prev.includes(rowId)
                    ? prev.filter(id => id !== rowId)
                    : [...prev, rowId]
            );
        }
    }

    const handleCheckAllOnChange = (e) => {
        setCheckedIds(e.target.checked ? filteredMembers.map(member => member.id) : []);
    }

    return <Layout
        searchBar={
            <SearchBar
                disabled={mode !== "view"}
                searchForm={searchForm}
                setSearchForm={setSearchForm}
                onSearch={handleSearchOnClick}
                onReset={handleSearchResetOnClick}
            />
        }
    >
        <MemberTable
            mode={mode}
            members={filteredMembers}
            totalCount={memberObj.members.length}
            checkedIds={checkedIds}
            onCheck={handleCheckOnChange}
            onCheckAll={handleCheckAllOnChange}
        />
        <MemberDetail
            mode={mode}
            form={form}
            setForm={setForm}
            disabled={!isFormEnabled}
            onChangeMode={changeMode}
            onConfirm={handleConfirmOnClick}
            onCancel={resetAll}
        />
    </Layout>
}

export default App;
