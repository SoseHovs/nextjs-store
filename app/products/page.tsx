import ProductsContainer from '@/components/products/ProductsContainer';
import { fetchAllProducts } from '@/utils/actions';
import ProductsGrid from '@/components/products/ProductsGrid';
import ProductsList from '@/components/products/ProductsList';
async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ layout?: string; search?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || '';

  const products = await fetchAllProducts({ search });

  return (
    <ProductsContainer
      totalProducts={products.length}
      grid={<ProductsGrid products={products} />}
      list={<ProductsList products={products} />}
    />
  );
}

export default ProductsPage;
