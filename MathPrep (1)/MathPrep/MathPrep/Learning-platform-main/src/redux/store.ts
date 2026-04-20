import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "./slices/coursesSlice";
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";
import { coursesApi } from "./api/coursesApi";
import { authApi } from "./api/authApi";

export const store = configureStore({
  reducer: {
    coursesReducer,
    cartReducer,
    authReducer,
    [coursesApi.reducerPath]: coursesApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      coursesApi.middleware,
      authApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
