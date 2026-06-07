import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunk from 'redux-thunk';

// ─── POSTS REDUCER ───────────────────────────────────────────────────────────
const postsReducer = (state = [], action) => {
  switch (action.type) {
    case 'FETCH_ALL':  return action.payload;
    case 'CREATE':     return [...state, action.payload];
    case 'UPDATE':
    case 'LIKE':       return state.map((p) => (p._id === action.payload._id ? action.payload : p));
    case 'DELETE':     return state.filter((p) => p._id !== action.payload);
    default:           return state;
  }
};

// ─── AUTH REDUCER ────────────────────────────────────────────────────────────
const authReducer = (state = { authData: null }, action) => {
  switch (action.type) {
    case 'AUTH':    return { ...state, authData: action.data };
    case 'LOGOUT':  return { ...state, authData: null };
    default:        return state;
  }
};

// ─── ROOT REDUCER ────────────────────────────────────────────────────────────
const rootReducer = combineReducers({ posts: postsReducer, auth: authReducer });

// ─── STORE ───────────────────────────────────────────────────────────────────
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
