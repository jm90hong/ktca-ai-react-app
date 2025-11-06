import useNumberStore from '../stores/numberStore';


export default function MinusPage() {
    const {number,minus} = useNumberStore();


    return (
        <div>
            <h1>MinusPage : {number}</h1>
            <button onClick={minus}>-1 감소</button>
        </div>
    )
}   