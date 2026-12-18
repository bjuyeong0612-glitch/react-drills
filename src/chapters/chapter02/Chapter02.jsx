import { styled } from "styled-components";

const StyledDiv = styled.div`
    width: 100%;
    border: 1px solid lightgray;
    padding: 20px;
`;

// ui 출력
// 시각적인 요소 + 동적인 데이터

// 서버에서 데이터를 응답 받았다고 가정
const boards = [
    {
        boardNo : 1,
        boardTitle : "제목입니다11",
        boardWriter : "짱구"
    },
    {
        boardNo : 2,
        boardTitle : "제목입니다22",
        boardWriter : "유미"
    },
    {
        boardNo : 3,
        boardTitle : "제목입니다33",
        boardWriter : "미유"
    },
    {
        boardNo : 4,
        boardTitle : "제목입니다44",
        boardWriter : "아카네"
    },
    {
        boardNo : 5,
        boardTitle : "제목입니다55",
        boardWriter : "나미코"
    }
];

export function BoardInfo({ boardNo, boardTitle, boardWriter }){
    console.log(boardNo, boardTitle, boardWriter);
    return(
        <StyledDiv>
            <div>게시글번호 : {boardNo}</div>
            <div>제목 : {boardTitle}</div> 
            작성자 : <strong>{boardWriter}</strong>
        </StyledDiv>
    );
} 

const TestComponent = (props) => {
    console.log(props);
};

export function Chapter02() {
    return (
        <>
            {
                boards.length > 0 ? 
                boards.map((e) => <BoardInfo {...e} key={e.boardNo} />) : 
                  <h2>조회 결과가 존재하지 않습니다.</h2>
            }
          {/*
            <BoardInfo {...boards[0]} />
            <BoardInfo {...boards[1]} />
            <BoardInfo {...boards[2]} />
          */}

            {/*<StyledDiv>
                <p>{boards[0].boardNo}</p>
                <h3>{boards[0].boardTitle}</h3> 
                작성자 : <strong>{boards[0].boardWriter}</strong>
            </StyledDiv>
            <StyledDiv>
                <p>{boards[1].boardNo}</p>
                <h3>{boards[1].boardTitle}</h3> 
                작성자 : <strong>{boards[1].boardWriter}</strong>
            </StyledDiv>
            <StyledDiv>
                <p>{boards[2].boardNo}</p>
                <h3>{boards[2].boardTitle}</h3> 
                작성자 : <strong>{boards[2].boardWriter}</strong>
            </StyledDiv>*/}
        </>
    );
}



