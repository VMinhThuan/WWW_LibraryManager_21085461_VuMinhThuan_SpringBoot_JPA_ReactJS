import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createOrder } from '../api/booksApi';

function CartPage() {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [showQr, setShowQr] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);
  }, []);

  const handleQuantityChange = (bookId, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map(item => 
      item.bookId === bookId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleRemove = (bookId) => {
    const updatedCart = cart.filter(item => item.bookId !== bookId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Giỏ hàng trống!');
      return;
    }
    try {
      const items = cart.map(item => ({ bookId: item.bookId, quantity: item.quantity }));
      const result = await createOrder(items);
      
      localStorage.removeItem('cart');
      setOrderId(result.orderId);
      
      if (paymentMethod === 'momo') {
        setShowQr(true);
      } else {
        alert('Đặt hàng thành công! (Thanh toán COD)');
        navigate('/');
      }
    } catch (err) {
      alert(err.message || 'Thanh toán thất bại');
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <div className="header-row">
        <h2>Giỏ Hàng Của Bạn</h2>
        <Link className="btn" to="/">
          Tiếp tục mua sắm
        </Link>
      </div>

      {cart.length === 0 ? (
        <p>Giỏ hàng của bạn đang trống.</p>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Tên sách</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.bookId}>
                  <td>{item.title}</td>
                  <td>{item.price.toLocaleString()} đ</td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.bookId, parseInt(e.target.value))}
                      style={{ width: '60px', padding: '5px' }}
                      min="1"
                    />
                  </td>
                  <td>{(item.price * item.quantity).toLocaleString()} đ</td>
                  <td>
                    <button className="btn danger" onClick={() => handleRemove(item.bookId)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ marginRight: '10px' }}><strong>Phương thức thanh toán:</strong></label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)} 
                className="form-control" 
                style={{ width: '250px', display: 'inline-block' }}
              >
                <option value="momo">Ví Điện Tử MoMo (Quét mã QR)</option>
                <option value="cod">Thanh toán khi nhận hàng (COD)</option>
              </select>
            </div>
            
            <h3>Tổng tiền: {totalAmount.toLocaleString()} đ</h3>
            <button className="btn success" onClick={handleCheckout} style={{ marginTop: '10px', fontSize: '1.1rem', padding: '10px 20px' }}>
              {paymentMethod === 'momo' ? 'Thanh toán MoMo' : 'Đặt hàng ngay (COD)'}
            </button>
          </div>

          {showQr && (
            <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
              <div className="modal-content" style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center', maxWidth: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                <h3 style={{ color: '#a50064', marginBottom: '15px' }}>Quét mã MoMo để thanh toán</h3>
                <p><strong>Mã đơn hàng:</strong> #{orderId}</p>
                <p><strong>Số tiền:</strong> {totalAmount.toLocaleString()} đ</p>
                
                <div style={{ margin: '20px auto', padding: '10px', border: '1px solid #ddd', width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                  <img 
                    src={`https://api.vietqr.io/image/970422-123456789-compact.jpg?amount=${totalAmount}&addInfo=Thanh%20toan%20don%20hang%20${orderId}`} 
                    alt="MoMo QR Code" 
                    style={{ width: '200px', height: '200px' }}
                  />
                </div>
                
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Sử dụng ứng dụng MoMo trên điện thoại để quét mã này.</p>
                <p style={{ color: '#ff9800', fontSize: '0.8rem', marginBottom: '20px' }}>Đây là môi trường thử nghiệm (Demo).</p>
                
                <button className="btn success" onClick={() => { setShowQr(false); navigate('/'); }} style={{ width: '100%', padding: '12px', fontSize: '1rem' }}>
                  Tôi đã quét mã và thanh toán
                </button>
                <button className="btn" onClick={() => setShowQr(false)} style={{ width: '100%', marginTop: '10px', padding: '10px', backgroundColor: '#ddd' }}>
                  Đóng
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default CartPage;
