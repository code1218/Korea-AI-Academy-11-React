import { useState } from 'react';
import { createRoot } from 'react-dom/client'
import InputSample from './InputSample';
import MultiInputSample from './MultiInputSample';
import MultiInputSample2 from './MultiInputSample2';
import MultiInputSample3 from './MultiInputSample3';

createRoot(document.getElementById('root')).render(<MultiInputSample3 />)

function App4() {

    let nums = [10, 20, 30, 40];

    nums = nums.map(n => {
        if (n === 20) {
            return 50;
        }
        return n;
    })

    return <></>
}

function App3() {

    const e = {
        target: {
            name: "username",
            value: "test1111",
        }
    }

    let user = {
        username: "test",
        password: "1234",
        name: "테스트",
    }

    user = {
        ...user,
        username: "test1234",
    }

    user = {
        ...user,
        [e.target.name]: e.target.value,
    }

    return <></>
}

function App2() {
    const [username, setUsername] = useState("test1234");
    const [password, setPassword] = useState("12341234");
    const [num, setNum] = useState(-9007000000000000);

    const handleResetOnClick = () => {
        setUsername("");
        setPassword("");
    }

    const handleNumOnClick = (n) => {
        setNum(num + n);
    }

    const fx = () => handleNumOnClick(1);

    return <>
        <h1>{num}</h1>
        {username}, {password}
        <button onClick={handleResetOnClick}>reset</button>
        <button onClick={fx}>+1</button>
        <button onClick={() => handleNumOnClick(-1)}>-1</button>
    </>
}


function App() {
    let count = 0;
    const username = [usernameValue, (v) => { console.log(v) }];
    console.log(username[0]);
    username[1](10);
    const a = () => { };
    a();

    // const countState = useState(0);
    // const countValue = countState[0];
    // const setCountValue = countState[1];

    const [countValue, setCountValue] = useState(0);

    const handleUpOnClick = () => {
        count++;
        console.log(count);
    }

    const handleUpOnClick2 = () => {
        setCountValue(countValue + 1);
    }

    console.log("함수 다시 호출??");

    return <>
        <h1>{count}</h1>
        <button onClick={handleUpOnClick}>+1</button>

        <h1>{countValue}</h1>
        <button onClick={handleUpOnClick2}>+1</button>
    </>
}