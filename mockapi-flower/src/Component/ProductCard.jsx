// chuyển chuỗi thành tiền 
const formatPrice = (price) => {
  const numberPrice = Number(price);
  if (Number.isNaN(numberPrice)) {
    return price;
  }
  return numberPrice.toLocaleString('vi-VN') + ' VND';
};

// khai báo component nhận 4 giá trị props được truyền vào từ component cha ProductList
const ProductCard = ({ product_tiennhut, onEdit, onDelete, isDeleting }) => {
  // lấy URL hình ảnh 
  const imageUrl = product_tiennhut.image || product_tiennhut.avatar || product_tiennhut.img;

  return (
    // article là một thẻ HTML cơ bản thể hiện một bài viết độc lập
    <article className="product-card">
      {/* nếu có URL hình ảnh thì hiển thị hình ảnh, nếu không có thì bỏ qua */}
      {imageUrl && <img src={imageUrl} alt={product_tiennhut.name} />}

      <div className="product-info">
        <h2>{product_tiennhut.name}</h2>
        {product_tiennhut.description && <p>{product_tiennhut.description}</p>}
        {product_tiennhut.price && <strong>{formatPrice(product_tiennhut.price)}</strong>}

        <div className="product-actions">
          {/* nút sửa sản phẩm */}
          <button type="button" className="edit-btn" onClick={() => onEdit(product_tiennhut)}>
            Sua
          </button>
          {/* nút xóa sản phẩm */}
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(product_tiennhut.id)}
            disabled={isDeleting}
          >
            {isDeleting ? 'Dang xoa...' : 'Xoa'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
