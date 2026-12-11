import { useState } from "react";

function MultiInputSample2() {
    const [inputValues, setInputValues] = useState({
        productName: "",
        quantity: "",
        price: "",
    });

    const [product, setProduct] = useState({
        productName: "",
        quantity: "",
        price: "",
    });

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValues({
            ...inputValues,
            [name]: value,
        });
    }

    const handleOnClick = () => {
        if (!inputValues.productName.trim() || !inputValues.quantity.trim() || !inputValues.price.trim()) {
            alert("모든 input을 입력하세요.");
            return;
        }

        setProduct(inputValues);
        
        setInputValues({
            productName: "",
            quantity: "",
            price: "",
        });
    }

    return <>
        <input type="text" name="productName" value={inputValues.productName} onChange={handleOnChange} placeholder="productName" />
        <input type="text" name="quantity" value={inputValues.quantity} onChange={handleOnChange} placeholder="quantity" />
        <input type="text" name="price" value={inputValues.price} onChange={handleOnChange} placeholder="price" />
        <button onClick={handleOnClick}>확인</button>
        <h1>품명: {product.productName}</h1>
        <h1>수량: {product.quantity}</h1>
        <h1>가격: {product.price}</h1>
    </>
}

export default MultiInputSample2;