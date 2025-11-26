import { useReducer, useContext } from "react";
import { themeContext } from "../App";
import { useFetch } from "../CustomHooks/useFetch.js";
import { default as UseMemoExample } from "./useMemo";

function reducerFn(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };
        case 'DECREMENT':
            return { count: state.count - 1 };
        case 'RESET':
            return { count: 0 };
        default:
            return state;
    }
}




export default function UseReducerExample() {


    const { data: users } = useFetch("https://jsonplaceholder.typicode.com/users");

    console.log("useFetch data", users);

    const { theme } = useContext(themeContext);
    console.log("Theme from context:", theme);


    const themeStyles = (theme) => (theme === 'light' ?
        { backgroundColor: '#fff', color: '#635959ff' } :
        { backgroundColor: '#333', color: '#fff' });

    const [state, dispatch] = useReducer(reducerFn, { count: 0 });
    return (
        <div style={themeStyles(theme)}>
            <h1>useReducer Example</h1>
            <h1>Count: {state.count}</h1>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>Decrement</button>
            <button onClick={() => dispatch({ type: 'RESET' })}>RESET</button>

            {users && users.length > 0 ? (
                users.map(user => <li key={user.id}>{user.name}</li>)
            ) : (
                <p>No data found</p>
            )}
<UseMemoExample/>
        </div>
    )


}
