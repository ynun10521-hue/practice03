import { configureStore, createSlice } from '@reduxjs/toolkit'

const user = createSlice({
  name: 'user',
  initialState: { name: '방문자'},
  reducers: {
    changeName: (state) => {
      state.name = state.name;
    },
  }
})

const cart = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    // 상품 추가 (이미 있으면 수량만+1, 없으면 새로 추가)
    addItem: (state, action) => {
      const index = state.findIndex((item) => item.id === action.payload.id);
      if (index > -1) {
        state[index].count++;
      } else {
        // 처음 담을 때 count: 1을 강제로 부여 (data.js에 count가 없을 수 있으므로)
        state.push({ ...action.payload, count: 1 });
      }
    },
    // 장바구니에서 아예 삭제
    deleteItem: (state, action) => {
      const index = state.findIndex((item) => item.id === action.payload);
      state.splice(index, 1);
    },
    // 수량 증가
    addCount(state, action) {
      const index = state.findIndex((item) => item.id === action.payload);
      if (index > -1) {
        state[index].count++;
      }
    }, 
    // 수량 감소 (1 미만으로 내려가지 않게 설정)
    subCount(state, action) {
      const index = state.findIndex((item) => item.id === action.payload); 
      if (index > -1 && state[index].count > 1) {
        state[index].count--;
      }
    },  
  }
});

export const { changeName } = user.actions
// removeItem 대신 의미가 명확한 deleteItem으로 변경 가능
export const { addItem, deleteItem, addCount, subCount } = cart.actions

export default configureStore({
  reducer: {
    user: user.reducer,
    cart: cart.reducer
  }
})