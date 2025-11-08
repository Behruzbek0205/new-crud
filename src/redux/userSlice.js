import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: [],
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action) => {
      state.value.push(action.payload);
    },
    deleteUser: (state, action) =>{
     state.value = state.value.filter(item => item.id !== action.payload)
    }
  },
});

export const { addUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;