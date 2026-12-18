import { Strong, Title } from "./Modules.styles";

export function WhatIsReact(){
    return <>
                <h2 style={{ color: "forestgreen", fontSize: "44px" }}>하하 이것이 리액트??</h2>
                
                <Title>스타일이 들어간 제목</Title>
                <Strong>스타일이 들어간 스트롱</Strong>
                
                <div>
                    <pre>
                        <p className="hello">리액트 조와용123</p>
                        <span>코드포매터 : 코드를 정리해 줌 : 프리티어 코드 포매터</span>
                    </pre>
                </div>
            </>
}

export function WhatIsJsx(){
    return <>
                <h2>JSX란 무엇인가</h2>
                <pre>
                    자바스크립트 엑스엠엘의 약자(javascriptXML).
                    자바스크립트 확장 문법. 리액트꺼는 아님. 하지만 리액트가 현재는 권장하고 있음.<br /><br />

                    React.createElement('h1', null, 'hello~')   : 너무 어려움
                    현재는 더 쉬운 JSX문법을 사용함. <strong>자바스크립트 코드 내부에서 리액트 엘리먼트를 생성할 수 있다.</strong>
                    자바스크립트의 모든 기능도 이용할 수 있다.<br /><br />

                    그러나 xml의 문법을 그대로 따라감.
                    ex 닫는 태그가 없으면 터짐.
                </pre>
        </>

}

export function WhatIsReactElement(){
    return <>
                <pre>
                    리액트 엘리먼트의 객체라는 것을 표현하기 위해 함수의 첫 글자를 대문자로 써야 한다.
                    함수형 컴포넌트(리액트 공식에서는 컴포넌트를 위해 이것만 쓰라고 권장)

                    위의 컴포넌트와 아래의 컴포넌트의 차이는 없음.

                    취향차이. 
                </pre>
           </>

}