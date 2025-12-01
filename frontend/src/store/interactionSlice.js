// frontend/src/store/interactionSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createInteractionAPI, getInteractionsByHcpAPI, getInteractionAPI, editInteractionAPI, callAgentAPI } from "../api/interactionApi";

export const createInteraction = createAsyncThunk("interactions/create", async (payload, thunkAPI) => {
  const res = await createInteractionAPI(payload);
  return res;
});

export const fetchInteractionsByHcp = createAsyncThunk("interactions/fetchByHcp", async (hcpId, thunkAPI) => {
  return await getInteractionsByHcpAPI(hcpId);
});

export const fetchInteraction = createAsyncThunk("interactions/fetchOne", async (id) => {
  return await getInteractionAPI(id);
});

export const editInteraction = createAsyncThunk("interactions/edit", async ({ id, updates }) => {
  return await editInteractionAPI(id, updates);
});

export const callAgent = createAsyncThunk("interactions/agent", async (payload) => {
  return await callAgentAPI(payload);
});

const initialState = {
  list: [],
  active: null,
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "interactions",
  initialState,
  reducers: {
    setActive(state, action) {
      state.active = action.payload;
    },
    clearActive(state) {
      state.active = null;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(createInteraction.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createInteraction.fulfilled, (state, action) => { state.loading = false; state.list.unshift(action.payload); state.active = action.payload; })
      .addCase(createInteraction.rejected, (state, action) => { state.loading = false; state.error = action.error; })

      .addCase(fetchInteractionsByHcp.pending, (state) => { state.loading = true; })
      .addCase(fetchInteractionsByHcp.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchInteractionsByHcp.rejected, (state, action) => { state.loading = false; state.error = action.error; })

      .addCase(fetchInteraction.fulfilled, (state, action) => { state.active = action.payload; })

      .addCase(editInteraction.fulfilled, (state, action) => {
        // update list
        state.list = state.list.map(it => it.id === action.payload.id ? action.payload : it);
        if (state.active && state.active.id === action.payload.id) state.active = action.payload;
      })

      .addCase(callAgent.fulfilled, (state, action) => {
        // agent returns enriched data; place in active.summary
        if (state.active) {
          state.active = {...state.active, ...action.payload};
        }
      });
  }
});

export const { setActive, clearActive } = slice.actions;
export default slice.reducer;
