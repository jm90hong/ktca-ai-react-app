import { useEffect, useState } from 'react';

export default function LifeCyclePage() {


   const [text,setText] = useState('안녕');
        

   const init = ()=>{
    //alert('페이지 로드됨');
   } 

   useEffect(() => {
    init();
   },[])


   useEffect(() => {
    alert('text 변경됨 ' + text);
   },[text]);


   const handleButtonClick = ()=>{
    setText('Hello');
   
   }


    return (
        <div>
            <h1>LifeCyclePage : {text}</h1>
            <button onClick={handleButtonClick}>클릭하기</button>
        </div>
    )
}