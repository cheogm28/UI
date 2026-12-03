
import * as z from "zod";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[],
    length: number,
    completed: number,
    pending: number
}

type TaskAction = { type: 'TODO_CREATE', payload: string } | { type: 'TODO_DELETE', payload: number } | { type: 'TODO_UPDATE', payload: number };

const todoSchema = z.object(
    {
        id: z.number(),
        text: z.string(),
        completed: z.boolean(),
    }
)

const stateSchema = z.object(
    {
        todos: z.array(todoSchema),
        length: z.number(),
        completed: z.number(),
        pending: z.number()
    });


export const getTasksInitialStates = (): TaskState => {

    const storage = localStorage.getItem('STATE_TODO');

    if (storage) {
        console.log(storage);
        let response = JSON.parse(storage)
        const validation = stateSchema.safeParse(response);
        if (validation.error) {
            response = {
                todos: [],
                length: 0,
                completed: 0,
                pending: 0
            }
        }
        return JSON.parse(storage)
    }

    return {
        todos: [],
        length: 0,
        completed: 0,
        pending: 0
    }



}


export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {

    switch (action.type) {

        case 'TODO_CREATE': {
            const newTodo: Todo = {
                id: Date.now(),
                text: action.payload,
                completed: false
            }

            return {
                ...state,
                length: state.length + 1,
                pending: state.pending + 1,
                todos: [newTodo, ...state.todos]
            }
        };

        case 'TODO_DELETE': {
            const isCompleted = state.todos.find((todo) => todo.id === action.payload)?.completed;
            return {
                ...state,
                length: state.length - 1,
                completed: isCompleted ? state.completed - 1 : state.completed,
                pending: !isCompleted ? state.pending - 1 : state.pending,
                todos: [...state.todos.filter((todo) => todo.id !== action.payload)]
            }
        }

        case 'TODO_UPDATE':
            const isCompleted = !state.todos.find((todo) => todo.id === action.payload)?.completed;
            const newTodos = [...state.todos.map((todo) => {
                if (todo.id !== action.payload) return todo
                return { ...todo, completed: isCompleted };
            })];
            return {
                ...state,
                completed: isCompleted ? state.completed + 1 : state.completed - 1,
                pending: !isCompleted ? state.pending - 1 : state.pending,
                todos: newTodos
            };

        default:
            return state
    }
}
