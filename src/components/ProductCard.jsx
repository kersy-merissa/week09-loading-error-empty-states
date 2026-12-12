// Basic card (layout is made exact in Step 1 so it matches the skeleton).
export default function ProductCard({ product }) {
  return (
    <article className="rounded-xl bg-white p-4 shadow">
      <img src={product.thumbnail} alt={product.title} className="w-full" />
      <h3 className="mt-2 text-sm font-medium">{product.title}</h3>
      <p className="text-sm font-semibold">${product.price.toFixed(2)}</p>
    </article>
  )
}
