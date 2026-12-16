import ProductsContainer from '@/components/products/ProductsContainer';
import { fetchAllProducts } from '@/utils/actions';

async function ProductsPage() {
  const products = await fetchAllProducts();

  return <ProductsContainer products={products} />;
}

export default ProductsPage;
