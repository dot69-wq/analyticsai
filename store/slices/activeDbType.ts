import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DbTypeState {
  mySql: boolean;
  postgreSql: boolean;
  snowflake: boolean;
}

const initialState: DbTypeState = {
  mySql: false,
  postgreSql: false,
  snowflake: false,
};

const activeDbState = createSlice({
  name: "activeDbState",
  initialState,
  reducers: {
    setActiveDbState: (
      state,
      action: PayloadAction<{
        type: keyof DbTypeState;
        value: boolean;
      }>
    ) => {
      // First reset all states to false
      (Object.keys(state) as Array<keyof DbTypeState>).forEach((key) => {
        state[key] = false;
      });
      // Then set the specified state to the value
      state[action.payload.type] = action.payload.value;
      console.log(`bro`);
    },
  },
});

export const { setActiveDbState } = activeDbState.actions;
export default activeDbState.reducer;
