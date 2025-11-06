
import useNumberStore from '../stores/numberStore';

export default function PlusPage() {


    const {number,plus} = useNumberStore();
    
    return (
        <div>
            <h1>PlusPage : {number}</h1>
            <button onClick={plus}>+1 증가</button>
            
        </div>
    )
}

