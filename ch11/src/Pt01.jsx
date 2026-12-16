import { useEffect, useState } from "react";

function Pt01() {
    // 좋아요 버튼
    const [like1, setLike1] = useState(0);
    const [like2, setLike2] = useState(0);
    const [result, setResult] = useState(0);

    useEffect(() => { setResult(prev => prev + (like1 * 10)) }, [like1]);
    useEffect(() => { setResult(prev => prev + (like2 * 100)) }, [like2]);

    const handleOnClick1 = () => {
        setLike1(prev => prev + 1);
    }

    const handleOnClick2 = () => {
        setLike2(prev => prev + 1);
    }

    return <>
        <button onClick={handleOnClick1}>좋아요1</button>
        <h1>like count1: {like1}</h1>
        <button onClick={handleOnClick2}>좋아요2</button>
        <h1>like count2: {like2}</h1>
        <h1>like sum: {result}</h1>
    </>
}

export default Pt01;