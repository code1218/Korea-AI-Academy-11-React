
import { createRoot } from 'react-dom/client'

function App() {
    const ages = [33, 34, 35];
    const n3 = 30;

    return <div>
        <Header n="10" n2="20" n3={30} />
        <Main nums={[10, 20, 30, 40]} names={["김준일", "김준이"]} ages={ages}></Main>
        <Footer phone={"010-1234-5678"} url={"http://test.com"} />
        <ParentBox childBox={<ChildBox />}>

        </ParentBox>
        <ParentBox2>
            <ChildBox></ChildBox>
        </ParentBox2>
        <A>
            <B />
        </A>
    </div>
}

function Header(props) {
    console.log(props.n);
    console.log(props.n2);
    return <header></header>
}

function Main(props) {
    console.log(props);

    return <main>
        <input type="text" />
    </main>
}

function Footer({ phone, url }) {
    const student = {
        name: "김준일",
        age: 33,
        address: "부산진구",
    }
    // 구조 분해(객체)
    // const name = student.name;
    // const age = student.age;
    // const address = student.address;
    const { name, address, age } = student;

    console.log(name);
    console.log(age);
    console.log(address);

    // 구조 분해(배열)
    const [size, color] = [30, 'red', 'vip'];
    console.log(size, color);

    const { n1, n2 } = props;

    return <footer></footer>
}

function ParentBox({ childBox }) {

    return <div>
        <h3>부모 박스</h3>
        {childBox}
    </div>
}

function ParentBox2({ children }) {

    return <div>
        <h3>부모 박스2</h3>
        {children}
    </div>
}

function ChildBox() {

    return <div>
        <h3>자식 박스</h3>
    </div>
}

function A({ c, children }) {
    return <div>
        {children}
    </div>
}

function B() {
    return <h1>자식</h1>
}

createRoot(document.getElementById('root')).render(<App />)


fx1({ name: "김준일", age: 33 }, [10, 20, 30], "부산진구");

function fx1({ name, age }, [n1, n2, n3], address) {
    console.log(name);
    console.log(age);
    console.log(n1);
    console.log(n2);
    console.log(n3);
    console.log(address);
}