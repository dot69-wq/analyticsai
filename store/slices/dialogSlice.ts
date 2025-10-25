import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface dataType {
  provider: string,
  environment: string,
  is_active: boolean | number,
};

interface DialogState {
  open: boolean;
  message: string;
  func: ((index?: number, type?: string) => Promise<void>) | null;
  index?: number; // ✅ Make index optional
  type?: string;
  data?: dataType  
}

const initialState: DialogState = {
  open: false,
  message: "",
  func: null,
  index: undefined,
  type: undefined,
};

const dialogSlice = createSlice({
  name: "dialog",
  initialState,
  reducers: {
    handleDialogClose: (state) => {
      state.open = false;
      state.func = null;
      state.index = undefined;
      state.type = undefined;
    },
    handleDialogOpen: (
      state,
      action: PayloadAction<{
        message: string;
        func: (index?: number, type?: string) => Promise<void>;
        index?: number;
        type?: string;
        data?: dataType;
      }>
    ) => {
      state.open = true;
      state.message = action.payload.message;
      state.func = action.payload.func;
      state.index = action.payload.index; // ✅ Will be undefined if not passed
      state.type = action.payload.type; // ✅ Will be undefined if not passed
      state.data = action.payload.data
    },
    handleExecute: (state) => {
      if (state.func) {
        state.func(state.index, state.type); // ✅ If index is undefined, it will be ignored
      }
      state.open = false;
      state.func = null;
      state.index = undefined;
      state.type = undefined;
    },
  },
});

export const { handleDialogClose, handleDialogOpen, handleExecute } =
  dialogSlice.actions;
export default dialogSlice.reducer;
