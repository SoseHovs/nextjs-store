import ProductsContainer from '@/components/products/ProductsContainer';
import { fetchAllProducts } from '@/utils/actions';

async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string; search?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || '';

  const products = await fetchAllProducts({ search });

  return <ProductsContainer products={products} />;
}

export default ProductsPage;
