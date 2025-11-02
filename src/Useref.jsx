import {useRef} from 'react';
function FocusInput(){
    const inputRef=useRef(null);
    const FocusInput=()=>{
        input.current.focus();

    };
    return(
        <input ref={inputRef} type="text"/>
        <button onclick={FocusInput}>Focus Input</button>
        </>
    );
}
export default FocusInput;