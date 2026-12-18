import axios from "axios";
import { useEffect, useState } from "react";

export function Reviews(props) {
    const id = props.id;
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        axios.get(`http://localhost:8009/foods/${id}/reviews`)
             .then((result) => {
                console.log(result);
                setReviews([...result.data]);
        });
    }, [id, props.refresh]);

    return  <table>
            <tbody>
            {
                reviews.length > 0 ? 
                reviews.map(r => <tr>
                                    <th>리뷰번호 : {r.reviewNo}</th>
                                    <td>{r.reviewContent}</td>
                                    <td>{r.createDate}</td>
                                </tr>) : 
                <tr>
                    <th colspan="3">아직 댓글이 존재하지 않습니다.</th>
                </tr>
            }
            </tbody>
            </table>
       
    
}