import ProductCard from './ProductCard';

export default function ProductGrid({ products, bundle }) {
  const columns =
    products.length >= 5
      ? 'grid-cols-1 sm:grid-cols-2 2xl:grid-cols-5'
      : 'grid-cols-1 sm:grid-cols-2';

  return (
    <div className={`grid w-full gap-3.5 ${columns}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} bundle={bundle} />
      ))}
    </div>
  );
}
