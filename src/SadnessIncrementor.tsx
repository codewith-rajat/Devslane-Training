import { type FC, memo, useState } from 'react';
import { sadButtonClicked } from './actions';
import { useDispatch } from 'react-redux';

type SadIncrementorProps = {};
const SadIncrementor: FC<SadIncrementorProps> = ()=>{
    const [quantity,setQuantity] = useState(0);
    const dispatch = useDispatch();

    function increment(){
        dispatch(sadButtonClicked(quantity,new Date()));
    }

    return <div>
        <h3>Are you sad?</h3>
        <input 
            type="number"
            value={quantity}
            onChange={(event)=>{setQuantity(+event.target.value)}} />
        <button onClick={increment} className='bg-indigo-700'>Yes</button>
    </div>
}

export default memo(SadIncrementor);