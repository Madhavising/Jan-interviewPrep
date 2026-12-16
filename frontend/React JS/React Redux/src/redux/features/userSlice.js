import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value = state.value + 1;
    },
    decrement: (state) => {
      state.value = state.value - 1;
    },
  },
});

export const { increment, decrement } = slice.actions;
export default slice.reducer;

/*
How Action is Dispatched in Redux Toolkit
When you call:

dispatch(increment());
Step-by-step:

✔ Step 1 — increment() creates a JS object
increment() → { type: "counter/increment" }
✔ Step 2 — dispatch() sends the action to the store
dispatch({ type: "counter/increment" });
✔ Step 3 — Store sends action to reducers
reducer(prevState, action);
✔ Step 4 — Reducer updates state
In RTK:

state.value += 1;
Immer converts that into:

return { ...state, value: state.value + 1 };
✔ Step 5 — Store saves new state
Then:

React-Redux’s useSelector sees state changed

Component re-renders */
