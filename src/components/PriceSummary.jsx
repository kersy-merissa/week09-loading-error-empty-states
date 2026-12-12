export default function PriceSummary({ products }) {
  const prices = products.map((p) => p.price)
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length
  return (
    <div className="grid grid-cols-3 gap-4 rounded-xl bg-white p-6 text-center shadow">
      <div>
        <p className="text-xs uppercase text-slate-500">Cheapest</p>
        <p className="text-lg font-semibold">${Math.min(...prices).toFixed(2)}</p>
      </div>
      <div>
        <p className="text-xs uppercase text-slate-500">Average</p>
        <p className="text-lg font-semibold">${avg.toFixed(2)}</p>
      </div>
      <div>
        <p className="text-xs uppercase text-slate-500">Most expensive</p>
        <p className="text-lg font-semibold">${Math.max(...prices).toFixed(2)}</p>
      </div>
    </div>
  )
}
