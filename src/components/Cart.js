import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import Table from 'react-bootstrap/Table';
import { addCount, subCount, deleteItem } from './store'; // 사용할 액션들 임포트

export default function Cart() {
  const state = useSelector((state) => state);
  const dispatch = useDispatch();

  return (
    <div className="container mt-5">
      <h1>{state.user.name}님의 장바구니입니다.</h1>
      
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>코드</th>
            <th>상품명</th>
            <th>수량</th>
            <th>변경</th>
          </tr>
        </thead>
        <tbody>
          {
            state.cart.map((item, i) => {
              return (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.title}</td>
                  <td>{item.count}</td>
                  <td>
                    <button className="btn btn-outline-secondary btn-sm me-1" 
                            onClick={() => dispatch(addCount(item.id))}>+</button>
                    <button className="btn btn-outline-secondary btn-sm me-1" 
                            onClick={() => dispatch(subCount(item.id))}>-</button>
                    <button className="btn btn-danger btn-sm" 
                            onClick={() => dispatch(deleteItem(item.id))}>삭제</button>
                  </td>
                </tr>          
              )
            })
          }   
        </tbody>
      </Table>
    </div>
  )
}