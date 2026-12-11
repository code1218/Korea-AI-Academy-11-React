import "./toolbar.css";

const MODE_LABEL = {
    view: "",
    register: "등록 중 - 내용을 입력하고 확인을 누르세요.",
    modify: "수정 중 - 수정할 상품을 1건 선택하세요.",
    delete: "삭제 중 - 삭제할 상품을 체크하세요.",
};

function Toolbar({ mode, searchInput, setSearchInput, onRegister, onModify, onDelete, onConfirm, onCancel, onSearch }) {

    const handleSearchInputOnChange = (e) => {
        setSearchInput(e.target.value);
    }

    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            onSearch();
        }
    }

    const isView = mode === "view"; // 조회 상태일 때만 등록/수정/삭제/조회 가능

    return <div className="toolbar">
        <div className="crud-buttons">
            <button className="btn-register" disabled={!isView} onClick={onRegister}>등록</button>
            <button className="btn-modify" disabled={!isView} onClick={onModify}>수정</button>
            <button className="btn-delete" disabled={!isView} onClick={onDelete}>삭제</button>
            <span className="divider"></span>
            <button className="btn-confirm" disabled={isView} onClick={onConfirm}>확인</button>
            <button className="btn-cancel" disabled={isView} onClick={onCancel}>취소</button>
            <span className="mode-label">{MODE_LABEL[mode]}</span>
        </div>
        <div className="search-box">
            <input
                type="text"
                placeholder="상품코드 / 상품명 / 분류 검색"
                disabled={!isView}
                value={searchInput}
                onChange={handleSearchInputOnChange}
                onKeyDown={handleSearchInputOnKeyDown}
            />
            <button disabled={!isView} onClick={onSearch}>조회</button>
        </div>
    </div>
}

export default Toolbar;
