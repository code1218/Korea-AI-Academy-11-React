import { useState } from "react";

function MultiInputSample3() {
    const [sumValue, setSumValue] = useState(0);
    const [calcForms, setCalcForms] = useState([
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,
            value: "",
        },
        {
            name: "num4",
            checked: false,
            value: "",
        },
    ]);

    const handleCheckedOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    checked: e.target.checked,
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const handleTextInputOnChange = (e) => {
        const newCalcForm = calcForms.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value,
                }
            }
            return form;
        });
        setCalcForms(newCalcForm);
    }

    const handleSumOnClick = () => {
        let result = 0;
        for (let i = 0; i < calcForms.length; i++) {
            if (calcForms[i].checked) {
                result += parseInt(calcForms[i].value);
            }
        }
        setSumValue(result);
    }


    return <>
        {
            calcForms.map(form => (
                <>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleCheckedOnChange} />
                    <input type="text" name={form.name} value={form.value} onChange={handleTextInputOnChange} />
                </>
            ))
        }

        <button onClick={handleSumOnClick}>합산</button>
        <h1>합계: {sumValue}</h1>
    </>
}

export default MultiInputSample3;