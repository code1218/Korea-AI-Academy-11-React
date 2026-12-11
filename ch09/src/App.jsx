import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import Toolbar from "./components/Toolbar";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

// 입력폼의 빈 상태 (초기화할 때 계속 재사용)
const EMPTY_FORM = {
    code: "",
    name: "",
    category: "",
    price: "",
    stock: "",
    regDate: "",
};

// 화면 모드
// "view"     : 조회 (기본) - 입력 불가, 체크 불가
// "register" : 등록 중   - 입력 가능
// "modify"   : 수정 중   - 테이블 단건 선택 → 입력 가능
// "delete"   : 삭제 중   - 테이블 다건 체크
function App() {
    // 1. 상품 배열 상태 - ch08의 todoObj와 같은 구조
    const [productObj, setProductObj] = useState({
        lastId: 4,
        products: [
            { id: 1, code: "P-001", name: "무선 마우스", category: "전자기기", price: 25000, stock: 120, regDate: "2026-11-02" },
            { id: 2, code: "P-002", name: "기계식 키보드", category: "전자기기", price: 89000, stock: 35, regDate: "2026-11-15" },
            { id: 3, code: "P-003", name: "A4 복사용지", category: "사무용품", price: 4500, stock: 500, regDate: "2026-11-20" },
            { id: 4, code: "P-004", name: "생수 2L (6입)", category: "식품", price: 6900, stock: 80, regDate: "2026-12-01" },
        ],
    });

    // 2. 현재 모드
    const [mode, setMode] = useState("view");

    // 3. 입력폼 상태 (input 여러 개를 객체 하나로 관리)
    const [form, setForm] = useState(EMPTY_FORM);

    // 4. 테이블에서 체크한 id 배열 (수정: 최대 1개, 삭제: 여러 개)
    const [checkedIds, setCheckedIds] = useState([]);

    // 5. 조회 input 값 / 실제 조회에 적용된 검색어
    const [searchInput, setSearchInput] = useState("");
    const [keyword, setKeyword] = useState("");

    // 화면에 보여줄 배열 = 전체 배열에서 검색어로 filter
    const filteredProducts = productObj.products.filter(product =>
        product.code.includes(keyword) ||
        product.name.includes(keyword) ||
        product.category.includes(keyword)
    );

    // 입력폼이 입력 가능한 경우: 등록 중 or 수정 중인데 행을 고른 상태
    const isFormEnabled = mode === "register" || (mode === "modify" && checkedIds.length === 1);

    // 모든 작업이 끝나거나 취소하면 처음 상태로
    const resetAll = () => {
        setMode("view");
        setForm(EMPTY_FORM);
        setCheckedIds([]);
    }

    // ───────── 모드 전환 버튼 ─────────
    const handleRegisterOnClick = () => {
        resetAll();
        setMode("register");
    }

    const handleModifyOnClick = () => {
        resetAll();
        setMode("modify");
    }

    const handleDeleteOnClick = () => {
        resetAll();
        setMode("delete");
    }

    const handleCancelOnClick = () => {
        resetAll();
    }

    // ───────── 확인 버튼: 모드에 따라 다른 처리 ─────────
    const isFormValid = () => {
        if (!form.code.trim() || !form.name.trim() || !form.category) {
            alert("상품코드, 상품명, 분류는 필수 입력입니다.");
            return false;
        }
        if (Number(form.price) < 0 || Number(form.stock) < 0) {
            alert("단가와 재고는 0 이상이어야 합니다.");
            return false;
        }
        return true;
    }

    // 폼(문자열) → 저장용 객체(숫자 변환)
    const formToProduct = () => ({
        ...form,
        code: form.code.trim(),
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
    });

    // [등록 확인] 배열 뒤에 새 객체 추가 → spread
    const registerProduct = () => {
        if (!isFormValid()) {
            return;
        }
        // 상품코드 중복 체크 → some
        if (productObj.products.some(product => product.code === form.code.trim())) {
            alert("이미 존재하는 상품코드입니다.");
            return;
        }

        setProductObj((prev) => ({
            lastId: prev.lastId + 1,
            products: [...prev.products, {
                id: prev.lastId + 1,
                ...formToProduct(),
            }],
        }));

        resetAll();
    }

    // [수정 확인] 선택한 id의 객체만 바꿔치기 → map
    const modifyProduct = () => {
        if (checkedIds.length === 0) {
            alert("수정할 상품을 선택하세요.");
            return;
        }
        if (!isFormValid()) {
            return;
        }

        const targetId = checkedIds[0];

        // 나 자신을 제외하고 같은 코드가 있으면 안 됨
        if (productObj.products.some(product => product.id !== targetId && product.code === form.code.trim())) {
            alert("이미 존재하는 상품코드입니다.");
            return;
        }

        setProductObj((prev) => ({
            ...prev,
            products: prev.products.map(product => {
                if (product.id === targetId) {
                    return {
                        ...product,
                        ...formToProduct(),
                    }
                }
                return product;
            }),
        }));

        resetAll();
    }

    // [삭제 확인] 체크된 id들을 빼고 새 배열 만들기 → filter + includes
    const deleteProducts = () => {
        if (checkedIds.length === 0) {
            alert("삭제할 상품을 체크하세요.");
            return;
        }
        if (!confirm(`${checkedIds.length}건을 삭제하시겠습니까?`)) {
            return;
        }

        setProductObj((prev) => ({
            ...prev,
            products: prev.products.filter(product => !checkedIds.includes(product.id)),
        }));

        resetAll();
    }

    const handleConfirmOnClick = () => {
        if (mode === "register") {
            registerProduct();
        } else if (mode === "modify") {
            modifyProduct();
        } else if (mode === "delete") {
            deleteProducts();
        }
    }

    // ───────── 조회 ─────────
    const handleSearchOnClick = () => {
        setKeyword(searchInput.trim());
    }

    // ───────── 테이블 체크 ─────────
    const handleCheckOnChange = (productId) => {
        if (mode === "modify") {
            // 단건 선택: 같은 행 다시 누르면 해제, 다른 행이면 그 행으로 교체
            if (checkedIds.includes(productId)) {
                setCheckedIds([]);
                setForm(EMPTY_FORM);
                return;
            }

            // 선택한 상품을 find로 찾아서 입력폼에 채우기
            const { id, ...rest } = productObj.products.find(product => product.id === productId);
            setCheckedIds([id]);
            setForm({
                ...rest,
                price: String(rest.price),
                stock: String(rest.stock),
            });
        }

        if (mode === "delete") {
            // 다건 선택: 있으면 빼고(filter), 없으면 추가(spread)
            setCheckedIds((prev) =>
                prev.includes(productId)
                    ? prev.filter(id => id !== productId)
                    : [...prev, productId]
            );
        }
    }

    // 삭제 모드에서 전체 선택 / 해제
    const handleCheckAllOnChange = (e) => {
        if (e.target.checked) {
            setCheckedIds(filteredProducts.map(product => product.id));
        } else {
            setCheckedIds([]);
        }
    }

    return <Layout>
        <Toolbar
            mode={mode}
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            onRegister={handleRegisterOnClick}
            onModify={handleModifyOnClick}
            onDelete={handleDeleteOnClick}
            onConfirm={handleConfirmOnClick}
            onCancel={handleCancelOnClick}
            onSearch={handleSearchOnClick}
        />
        <ProductForm form={form} setForm={setForm} disabled={!isFormEnabled} />
        <ProductTable
            mode={mode}
            products={filteredProducts}
            totalCount={productObj.products.length}
            checkedIds={checkedIds}
            onCheck={handleCheckOnChange}
            onCheckAll={handleCheckAllOnChange}
        />
    </Layout>
}

export default App;
