import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, useNavigate, Link } from 'react-router-dom';
import { Container, Nav, Navbar, Row, Col } from 'react-bootstrap';
import { useState } from 'react';

// 컴포넌트 임포트
import About from './components/About';
import Details from './components/Details';
import Cart from './components/Cart';
import data from './components/data';

import {addItem} from './components/store';
import { useDispatch } from 'react-redux';

function App() {
  const navigate = useNavigate();
  const [bests] = useState(data);
  const dispatch = useDispatch();

  return (
    <div className="App">
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>My Shop</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/about')}>About</Nav.Link>
            <Nav.Link onClick={() => navigate('/about/information')}>Information</Nav.Link>
            <Nav.Link onClick={() => navigate('/about/location')}>Location</Nav.Link>
            <Nav.Link onClick={() => navigate('/cart')}>Cart</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={
          <Container className="wrap">
            <div className="visual_main">
              <img src={process.env.PUBLIC_URL + '/images/visual_main_01.jpg'} alt="메인" style={{ width: '100%' }} />
            </div>
            <h2 className="my-4">베스트 상품</h2>
            <Row className='best_product'>
              {
                bests.map((best, index) => (
                  <Col md={4} className='best_box' key={index} style={{ marginBottom: '30px' }}> 
                    
                    {/* Link를 사용하여 상세페이지로 데이터 연결 */}
                    <Link to={`/details/${best.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div className="product_item">
                        <img src={best.image} style={{ width: '100%' }} alt={best.title} />
                        <h4 className="mt-2">{best.title}</h4>
                        <p>{best.desc}</p>
                        <p><strong>{best.price}원</strong></p>
                      </div>
                    </Link>

                    <button 
                      className="btn btn-primary" 
                      onClick={() => dispatch(addItem(best))}
                    >
                      장바구니 담기
                    </button>
                    
                  </Col>
                ))
              }
            </Row>
          </Container>
        } />
        
        <Route path="/details/:id" element={<Details bests={bests} />} />
        <Route path="/cart" element={<Cart />} />

        <Route path='/about' element={<About />} >
          <Route path='information' element={<div>Information Page</div>} />
          <Route path='location' element={<div>Location Page</div>} />
        </Route>

        <Route path="*" element={<div>404: 없는 페이지입니다.</div>} />
      </Routes>
    </div>
  );
}

export default App;