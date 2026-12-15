function ProductTable({ mode, products, checkedIds, totalCount, onCheck, onCheckAll }) {
    const totalAmount = products.reduce((acc, cur) => acc + (cur.price * cur.stock), 0);
    const isCheckable = ["modify", "delete"].includes(mode);
    // const isAllChecked = products.length > 0 && products.filter(p => !checkedIds.find(id => id === p.id)).length === 0;
    const isAllChecked = products.length > 0 && products.every(p => checkedIds.includes(p.id));

    return <main>
        <div>
            <div>조회: {products.length}건 / 전체: {totalCount}건</div>
            <div>재고 금액 합계: {totalAmount}(원)</div>
        </div>
        <table>
            <thead>
                <tr>
                    <th>
                        <input type="checkbox" checked={isAllChecked} disabled={!isCheckable || mode !== "delete"} onChange={onCheckAll} />
                    </th>
                    <th>상품코드</th>
                    <th>상품명</th>
                    <th>분류</th>
                    <th>단가(원)</th>
                    <th>재고 수량</th>
                    <th>등록일</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map(p => (
                        <tr key={p.id}>
                            <td>
                                <input type="checkbox" disabled={!isCheckable} checked={checkedIds.includes(p.id)} onChange={() => onCheck(p.id)} />
                            </td>
                            <td>{p.code}</td>
                            <td>{p.name}</td>
                            <td>{p.category}</td>
                            <td>{p.price}</td>
                            <td>{p.stock}</td>
                            <td>{p.regDate}</td>
                        </tr>
                    ))
                }

            </tbody>
        </table>
    </main>
}

export default ProductTable;