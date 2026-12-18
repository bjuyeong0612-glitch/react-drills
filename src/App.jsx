import { HeaderComponent } from "./include/HeaderComponent.jsx";

import { Chapter01 } from "./chapters/chapter01/Chapter01.jsx";
import { Chapter02 } from "./chapters/chapter02/Chapter02.jsx";
import { Chapter03 } from "./chapters/chapter03/Chapter03.jsx";
import { Study } from "./chapters/study/Study.jsx";
import { HumanList } from "./chapters/humans/HumanList.jsx";
import { HumanDetail } from "./chapters/humans/HumanDetail.jsx";
import { HumanInsert } from "./chapters/humans/HumanInsert.jsx";
import { HumanDelete } from "./chapters/humans/HumanDelete.jsx";

import { Routes, Route } from "react-router";
import { Foods } from "./chapters/foods/Foods.jsx";
import { FoodDetail } from "./chapters/foods/FoodDetail.jsx";

function App() {
  return (
    <>
        <HeaderComponent />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <h1>메인</h1>
                <p>아아 토모에모노~~</p>
              </>
            } />
            <Route path="/chap01" element={<Chapter01 />} />
            <Route path="/chap02" element={<Chapter02 />} />
            <Route path="/chap03" element={<Chapter03 />} />
            <Route path="/study" element={<Study />} />
            <Route path="/humans" element={<HumanList />} />
            <Route path="/human" element={<HumanDetail />} />   
            <Route path="/create" element={<HumanInsert />} />       
            <Route path="/delete" element={<HumanDelete />} />
            <Route path="/foods" element={<Foods />} /> 
            <Route path="/foods/:id" element={<FoodDetail />} />      
            <Route path="*" element={<h1>존재하지 않는 페이지입니다.</h1>} />
          </Routes>
        </main>
    </>
  );
}

export default App;
