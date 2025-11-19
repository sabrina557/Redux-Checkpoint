// Imports
import { ADD_TASK, DELETE_TASK , DONE_TASK, EDIT_TASK} from "../ActionType/toDoActionType";

// Initial state
const initialState = {
    taskarray: [
        { id: new Date(), description: "Aller en salle de sport", isDone: false },
        { id: new Date(), description: "Faire les courses", isDone: false },
    ],
};

// Reducer (pure function)
const toDoReducers = (state = initialState, { type, payload } = {}) => {
    switch (type) {
        case ADD_TASK:
            return { ...state, taskarray: [...state.taskarray, payload] };
        case DELETE_TASK:
            return { ...state, taskarray: state.taskarray.filter((tsk) => tsk.id !== payload) };


        case EDIT_TASK:            return {
                ...state,
                taskarray: state.taskarray.map((tsk => tsk.id === payload.id ? { ...tsk, description: payload.descriptionToEdit } : tsk))
            };
        case DONE_TASK:
            return {
                ...state,
                taskarray: state.taskarray.map((tsk) => tsk.id === payload ? { ...tsk, isDone: !tsk.isDone } : tsk)
            };
        default:
            return state;
    }
};

// Export
export default toDoReducers;