
const initialState = {
    count :0
};

function counterReducer(state = initialState,action){
    switch(action.type){
        case "INCRIMENT" :
            return {count :state.count + 1};
            case "DECRIMENT":
                return {count :state.count -1};
                default :
                return state;
    }
}
const store =createStore(counterReducer);

store.subscribe(()=>{
    console.log("Updated state:" , store.getState())
})
    store.dispatch({type: "INCRIMENT"});
    store.dispatch({type: "DECRIMENT"});
    store.dispatch({type: "INCRIMENT"});
