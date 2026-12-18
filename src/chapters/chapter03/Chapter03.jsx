import { useEffect, useState } from "react";

export function Chapter03(){
    const [count, setCount] = useState(0);
    const onClickButton = () => {
        setCount((count) => count + 1);
    }

    useEffect(() => {
        alert("안녕");
    }, [count]);

    const [text, setText] = useState("");
    const inputText = (e) => {
        setText(e.target.value);
    }

    return (
      <>
        <h2>매우매우매우 중요</h2>
        <br />
        <h3>{count}</h3>
        <button onClick={onClickButton}>님들도 눌러보셈 숫자가 증가함</button>
        <hr />
        <h2>사용자에게 값 입력받기</h2>
        <br />
        <br />
        <input type="text" onChange={inputText}/><br />
        <span>사용자가 입력한 값 : {text}</span>
      </>
    );
}