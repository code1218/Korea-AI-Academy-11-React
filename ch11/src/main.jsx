import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client'
import Pt01 from './Pt01';
import Pt02 from './Pt02';

createRoot(document.getElementById('root')).render(<Pt02 />);

function App() {
	console.log("App 호출");
	const [a, setA] = useState(10);
	const [b, setB] = useState(30);
	const [c, setC] = useState(30);

	useEffect(() => { console.log("App 마운트") });
	useEffect(() => { console.log("App 마운트2") }, [a, b]);
	useEffect(() => { console.log("App 마운트3") }, []);

	return <>
		<button onClick={() => setA(prev => prev + 1)}>A버튼</button>
		<button onClick={() => setB(prev => prev + 1)}>B버튼</button>
		<button onClick={() => setC(prev => prev + 1)}>C버튼</button>
		<Box1>

		</Box1>
		<Box2>

		</Box2>
		<Box3>

		</Box3>
		<Box4 />
	</>
}

function Box1() {
	console.log("Box1 호출");
	const [b1, setB1] = useState(20);
	useEffect(() => { console.log("Box1 마운트") });

	return <div>
		<button onClick={() => setB1(b1 + 1)}>B1버튼</button>
	</div>
}

function Box2() {
	console.log("Box2 호출");
	return <div>
	</div>
}

function Box3() {
	const [n1, setN1] = useState(10);
	const [n2, setN2] = useState(0);
	const [isLoading, setLoading] = useState(true);

	const handleOnClick = () => {
		const r = n1 + 1;

		setN1(r);
		setN2(r * 2);
	}

	useEffect(() => {
		if (isLoading) {
			setLoading(false);
			return;
		}
		setN2(n1 * 2);
	}, [n1]);

	return <>
		<button onClick={handleOnClick}>증가</button>
		<h1>{n1}</h1>
		<h1>{n2}</h1>
	</>
}

function Box4() {
	const [b4, setB4] = useState(0);

	const handleOnClick = () => {
		setB4(prev => prev + 1);
	}

	useEffect(() => {
		console.log("Box4 마운트", b4);

		return () => {
			console.log("Box4 언마운트", b4);
		}
	}, [b4]);

	return <>
		<button onClick={handleOnClick}>B4버튼</button>
	</>
}


let mount = () => { }	//초기화
let unmount = () => { } //초기화

function uF(callBack) {
	mount = callBack;
	unmount = mount();
}

uF(() => {
	console.log("마운트");
	return () => {
		console.log("언마운트");
	}
});

mount();
unmount();
