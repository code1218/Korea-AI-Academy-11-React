import "./layout.css";

// 위: 제목 + 조회조건 / 아래: 왼쪽 테이블 + 오른쪽 상세 패널
function Layout({ searchBar, children }) {

    return <div className="layout">
        <div className="container">
            <header>
                <h1>회원 관리</h1>
                {searchBar}
            </header>
            <main>
                {children}
            </main>
        </div>
    </div>
}

export default Layout;
