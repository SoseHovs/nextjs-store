'use client';

import { useSearchParams } from 'next/navigation';
import ProductsGrid from './ProductsGrid';
import ProductsList from './ProductsList';
import { LuLayoutGrid, LuList } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { Product } from '@/lib/generated/prisma/client';

function ProductsContainer({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const layout = searchParams.get('layout') || 'grid';

  function changeLayout(newLayout: 'grid' | 'list') {
    const params = new URLSearchParams(window.location.search);
    params.set('layout', newLayout);

    window.history.replaceState(null, '', `?${params.toString()}`);
  }

  const totalProducts = products.length;

  return (
    <>
      <section>
        <div className="flex justify-between items-center">
          <h4 className="font-medium text-lg">
            {totalProducts} product{totalProducts !== 1 && 's'}
          </h4>

          <div className="flex gap-x-4">
            <Button
              variant={layout === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => changeLayout('grid')}
            >
              <LuLayoutGrid />
            </Button>

            <Button
              variant={layout === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => changeLayout('list')}
            >
              <LuList />
            </Button>
          </div>
        </div>

        <Separator className="mt-4" />
      </section>

      <div>
        {totalProducts === 0 ? (
          <h5 className="text-2xl mt-16">
            Sorry, no products matched your search...
          </h5>
        ) : layout === 'grid' ? (
          <ProductsGrid products={products} />
        ) : (
          <ProductsList products={products} />
        )}
      </div>
    </>
  );
}

export default ProductsContainer;
