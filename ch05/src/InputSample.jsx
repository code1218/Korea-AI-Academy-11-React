import { useState } from "react";

function InputSample() {
    const [text, setText] = useState('');
    const [text2, setText2] = useState('');

    const onChange = (e) => {
        setText(e.target.value);
    };

    const onChange2 = (e) => {
        setText2(e.target.value);
    };

    return <div>
        <input onChange={onChange} value={text} />
        <input onChange={onChange2} value={text2} />
        <button onClick={() => { setText(""); }}>초기화</button>
        <button onClick={() => { setText2(""); }}>초기화2</button>
        <div>
            <b>값: {text}</b>
            <b>값: {text2}</b>
        </div>
    </div>
}

export default InputSample;