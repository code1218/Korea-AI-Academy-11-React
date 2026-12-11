import "./producttable.css";

function ProductTable({ mode, products, totalCount, checkedIds, onCheck, onCheckAll }) {

    // 재고 금액 합계 → reduce
    const totalAmount = products.reduce((sum, product) => sum + product.price * product.stock, 0);

    // 수정/삭제 모드일 때만 체크 가능
    const isCheckable = mode === "modify" || mode === "delete";

    // 전체 체크 여부 (삭제 모드에서만 사용) → every
    const isAllChecked = products.length > 0 && products.every(product => checkedIds.includes(product.id));

    const handleRowOnClick = (productId) => {
        if (!isCheckable) {
            return;
        }
        onCheck(productId);
    }

    return <div className="product-table">
        <div className="table-info">
            <span>
                조회 <b>{products.length}</b>건 / 전체 {totalCount}건
                {mode === "delete" && <> · 선택 <b>{checkedIds.length}</b>건</>}
            </span>
            <span>재고금액 합계 <b>{totalAmount.toLocaleString()}</b>원</span>
        </div>
        <div className={`table-wrap ${isCheckable ? "checkable" : ""}`}>
            <table>
                <thead>
                    <tr>
                        <th className="check">
                            {/* 전체선택은 삭제(다건)에서만 */}
                            <input
                                type="checkbox"
                                disabled={mode !== "delete"}
                                checked={mode === "delete" && isAllChecked}
                                onChange={onCheckAll}
                            />
                        </th>
                        <th>번호</th>
                        <th>상품코드</th>
                        <th>상품명</th>
                        <th>분류</th>
                        <th>단가</th>
                        <th>재고</th>
                        <th>재고금액</th>
                        <th>등록일</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.length === 0
                            ? <tr>
                                <td colSpan={9} className="empty">조회된 상품이 없습니다.</td>
                            </tr>
                            : products.map((product, index) => {
                                const isChecked = checkedIds.includes(product.id);
                                return <tr
                                    key={product.id}
                                    className={isChecked ? "selected" : ""}
                                    onClick={() => handleRowOnClick(product.id)}
                                >
                                    <td className="check">
                                        <input
                                            type="checkbox"
                                            disabled={!isCheckable}
                                            checked={isChecked}
                                            onChange={() => onCheck(product.id)}
                                            onClick={(e) => e.stopPropagation()} // 행 클릭과 중복 실행 방지
                                        />
                                    </td>
                                    <td>{index + 1}</td>
                                    <td>{product.code}</td>
                                    <td className="left">{product.name}</td>
                                    <td>{product.category}</td>
                                    <td className="right">{product.price.toLocaleString()}</td>
                                    <td className="right">{product.stock.toLocaleString()}</td>
                                    <td className="right">{(product.price * product.stock).toLocaleString()}</td>
                                    <td>{product.regDate}</td>
                                </tr>
                            })
                    }
                </tbody>
            </table>
        </div>
    </div>
}

export default ProductTable;
