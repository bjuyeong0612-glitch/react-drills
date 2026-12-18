import { useNavigate } from "react-router";

export function HeaderComponent(){
  const navi = useNavigate();
  return(
      <header>
        <nav className="nav">
          <h1><a>리액트</a></h1>
          <div>
            <a onClick={() => navi("/")}>홈</a>
            {/*<a onClick={() => navi("/chap01")}>ch01</a>
            <a onClick={() => navi("/chap02")}>ch02</a>
            <a onClick={() => navi("/chap03")}>ch03</a>
            <a onClick={() => navi("/study")}>스터디</a>
            <a onClick={() => navi("/humans")}>회원목록조회</a>
            <a onClick={() => navi("/human")}>회원상세조회</a>
            <a onClick={() => navi("/create")}>회원추가</a>
            <a onClick={() => navi("/delete")}>회원탈퇴</a>*/}
            <a onClick={() => navi("/foods")}>부산ㄱㄱ</a>
          </div>
        </nav>
      </header>
  );
}