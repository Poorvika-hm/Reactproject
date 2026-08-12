function Product({ product, addToCart }) {
    return (
        <div className="product-card">

            <div className="product-icon">
                {product.icon}
            </div>

            <div className="product-details">

                <h3>
                    {product.name}
                </h3>

                <p>
                    {product.category}
                </p>

                <h4>
                    Rs. {product.price.toLocaleString()}
                </h4>

                <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default Product;