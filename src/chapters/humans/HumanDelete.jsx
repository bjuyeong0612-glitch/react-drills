import { useState } from "react";
import { deleteHuman } from "../api/humanApi";
import { useNavigate } from "react-router";
import { Message } from "./Message";

export function HumanDelete(){
    const [humanNo, setHumanNo] = useState("");
    const [msg, setMsg] = useState("");
    const [loading, isLoading] = useState(false);
    const navi = useNavigate();

    const handleSubmit = e =>{
        e.preventDefault();

        if(humanNo === ""){
            setMsg("삭제할 회원정보를 입력하세요.");
            return;
        }
        if(!/\d{1,}/.test(humanNo)){
            setMsg("회원정보는 숫자만 가능합니다.");
            setHumanNo("");
            return;
        }
        if(!confirm("정말로 탈퇴하시겠습니까?")) {
            return;
        }

        deleteHuman(humanNo).then((result) => {
            isLoading(true);
            setTimeout(() => {
                navi("/");
            }, 500);            
        });
    };

    if(loading){
        return <h2>회원 탈퇴중입니다... 잠시만 기다려주십시오...</h2>
    }

    return (
        <>
            <h2>회원 탈퇴하기</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="deleteNo">회원번호</label>
                <input 
                    type="text" 
                    id="deleteNo" 
                    value={humanNo} 
                    onChange={(e) => setHumanNo(e.target.value)}
                />
                <p>
                    <button>삭제하기</button>
                </p>
            </form>

            <Message msg={msg} />
        </>
    )
}