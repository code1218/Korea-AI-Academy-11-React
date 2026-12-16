import { useEffect, useState } from "react";

function Pt02() {
    const [serverData, setServerData] = useState(null);
    const [serverData2, setServerData2] = useState(null);

    const [form, setForm] = useState("");

    const handleRequestOnClick = () => {
        req({ name: form }).then(resp => {
            alert(`상태코드: ${resp.status}
${resp.message}`);
            setServerData(resp.data);
        });
    }

    useEffect(() => {
        if (!!serverData) {
            req2(serverData.address).then(resp => {
                setServerData2(resp);
            });
        }
    }, [serverData]) //serverData의 상태가 바뀌면 동작하게 만듬!, serverData가 null이면 동작하면 안됨.

    return <>
        <input type="text" placeholder="이름" value={form} onChange={e => setForm(e.target.value)} />
        <button onClick={handleRequestOnClick}>요청</button>
        <h3>조회된 사용자 정보</h3>
        {
            !serverData
                ? <h2>조회 결과 없음.</h2>
                : <h2>이름 : {serverData.name}, {serverData.age}, {serverData.address}, {serverData2?.message} </h2>
        }
    </>
}

async function req(params) {
    const users = [
        {
            name: "김준일",
            age: 33,
            address: "부산진구",
        },
        {
            name: "김준이",
            age: 34,
            address: "동래구",
        },
        {
            name: "김준삼",
            age: 35,
            address: "남구",
        },
    ]

    const foundUser = users.find(u => u.name === params.name);
    if (!foundUser) {
        return {
            status: 404,
            message: "존재하지 않는 사용자입니다.",
            data: null,
        }
    }

    return {
        status: 200,
        message: "사용자 정보를 찾았습니다.",
        data: foundUser,
    }
}

async function req2(addr) {
    const addresses = ["부산진구", "남구"];

    if (!addresses.includes(addr)) {
        return {
            status: 404,
            message: "등록되지 않은 주소입니다."
        }
    }

    return {
        status: 200,
        message: "등록된 주소입니다."
    }
}

export default Pt02;