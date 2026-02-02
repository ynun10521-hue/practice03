import React from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "./store";

export default function Details(props) {
  const { bests } = props;
  const { id } = useParams(); // URL에서 'best-01' 같은 값을 가져옴
  const dispatch = useDispatch();

  // URL의 id와 데이터의 id가 일치하는 상품 찾기
  const product = bests.find((item) => item.id === id);

  // 데이터를 찾지 못했을 때 에러 방지 처리
  if (!product) {
    return <div className="container mt-5"><h3>상품을 찾을 수 없습니다.</h3></div>;
  }

  return (
    <div className="container mt-5">
      <h1>Details Page</h1>
      <div className="row">
        <div className="col-md-6">
          <img src={product.image} alt="상세페이지 이미지" style={{ width: '100%' }} />
        </div>
        <div className="col-md-6">
          <h4 className="pt-3">{product.title}</h4>
          <p>{product.desc}</p>
          <p>가격: {product.price}원</p>
          <hr />
          <button className="btn btn-danger" onClick={() => dispatch(addItem(product))}>장바구니 담기</button>
        </div>
      </div>
    </div>
  );
}

//<button onClick = {() => dispatch(addItem({id: bests[id], title: bests[id].title, count: 1}))}>장바구니 담기</button>