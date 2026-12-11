function Main3() {

    const isShow = false;

    console.log(0 || true || 10);
    console.log(true && 1 && 10);


    return <>
        {isShow ? <h1>보임1</h1> : <></>}
        {isShow && <h1>보임2</h1>}
        {isShow || <h1>보임3</h1>}
    </>
}

export default Main3;