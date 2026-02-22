import { useSelector,useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  saveHistory,
} from "./counterSlice";

export default function Counter(){
    const count=useSelector((state)=>state.counter.value);
    const history=useSelector((state)=>state.counter.history);
    const dispatch = useDispatch();

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>dispatch(increment())}>+</button>
            <button onClick={()=>dispatch(decrement())}>-</button>
            <button onClick={()=>dispatch(incrementByAmount(5))}>+5</button>
            <button onClick={()=>dispatch(saveHistory())}>save</button>
            <h3>history : </h3>
            {history.map((h,i)=>(
                <p key={i}>{h}</p>
            ))}
        </div>
    )
}

































