import axios from "axios";
import { useState } from "react";
import { getHuman } from "../api/humanApi";
import { Message } from "./Message";

export function HumanDetail(){
    const [humanNo, setHumanNo] = useState("");
    const [msg, setMsg] = useState("");
    const [human, setHuman] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if(humanNo.trim() === ""){
            setMsg("조회할 회원번호를 입력해 주세요.");
            setHuman(null);
            return;
        }

        if(!/\d{1,}/.test(humanNo)) {
            setMsg("회원번호는 숫자만 입력해 주세요.");
            setHuman(null);
            return;
        }

        getHuman(humanNo)
        .then((res) => {
            setHuman(res);
            setMsg("");
        })
        .catch((err) => {
            setHuman(null);
            setMsg(err.response.data.message);
        });
    }

    return (
        <>
            <h2>상세조회</h2>

            <form onSubmit={handleSubmit}>
                <label htmlFor="no">회원번호</label>
                <input 
                    type="text" 
                    id="no" 
                    onChange={(e) => setHumanNo(e.target.value)}
                    value = {humanNo}
                />
                <p>
                    <button>조회하기</button>
                </p>
            </form>

            <Message msg={msg} />
            {
                human &&
                            <article>
                                <h3>{human.humanName}</h3>
                                <p>
                                    회원번호 : {human.humanNo}번 <br />
                                    나이 : {human.humanAge}
                                </p>
                            </article>
            }
        </>
    )
}