import "./productform.css";

function ProductForm({ form, setForm, disabled }) {

    // input 여러 개를 name 속성 하나로 처리 (ch05 MultiInput 복습)
    const handleFormOnChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    // fieldset에 disabled를 주면 안에 있는 input/select가 한 번에 disabled 됨
    return <fieldset className="product-form" disabled={disabled}>
        <label>
            <span className="required">상품코드</span>
            <input type="text" name="code" placeholder="P-000" value={form.code} onChange={handleFormOnChange} />
        </label>
        <label>
            <span className="required">상품명</span>
            <input type="text" name="name" value={form.name} onChange={handleFormOnChange} />
        </label>
        <label>
            <span className="required">분류</span>
            <select name="category" value={form.category} onChange={handleFormOnChange}>
                <option value="">선택</option>
                <option value="전자기기">전자기기</option>
                <option value="사무용품">사무용품</option>
                <option value="식품">식품</option>
                <option value="생활용품">생활용품</option>
            </select>
        </label>
        <label>
            <span>단가</span>
            <input type="number" name="price" min="0" value={form.price} onChange={handleFormOnChange} />
        </label>
        <label>
            <span>재고</span>
            <input type="number" name="stock" min="0" value={form.stock} onChange={handleFormOnChange} />
        </label>
        <label>
            <span>등록일</span>
            <input type="date" name="regDate" value={form.regDate} onChange={handleFormOnChange} />
        </label>
    </fieldset>
}

export default ProductForm;
