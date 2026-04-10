let timer;
export const Debounce = (fn) =>{
    clearTimeout(timer);
    timer = setTimeout(()=>{
        fn();
    }, 1000)
}