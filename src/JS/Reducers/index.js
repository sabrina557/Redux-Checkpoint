import { combineReducers } from "redux";   

import toDoReducers from "./toDoReducers";

const rootReducer = combineReducers({toDoReducers}); 
export default rootReducer;
