import React from "react";
import ProductContainer from "../ProductContainer/ProductContainer";
import ProductDetails from "../ProductContainer/ProductDetails/ProductDetails";
import ProductImage from "../ProductContainer/ProductImage/ProductImage";

// Product Card component
const ProductCard = ({
  product: { title, price, image, id, quantity },
  product,
  onOwnPage,
  onCart,
}) => {
  return (
    <ProductContainer>
      <ProductImage image={image} />
      <ProductDetails
        products={product}
        title={title}
        price={price}
        onOwnPage={onOwnPage}
        productId={id}
        onCart={onCart}
        quantity={quantity}
      />
    </ProductContainer>
  );
};

export default ProductCard;
