import { Plus } from 'lucide-react'
import ProductEntryCard from './ProductEntryCard.jsx'
import RFQSectionHeading from './RFQSectionHeading.jsx'

export default function ProductRequirements({
  products,
  errors,
  onProductChange,
  onAddProduct,
  onRemoveProduct,
}) {
  return (
    <div>
      <RFQSectionHeading label="Step 2" title="Product Requirements" />

      <div className="mt-6 space-y-5">
        {products.map((product, index) => (
          <ProductEntryCard
            key={product.id}
            product={product}
            index={index}
            errors={errors}
            onChange={onProductChange}
            onRemove={onRemoveProduct}
            canRemove={products.length > 1}
          />
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onAddProduct}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gold-muted/70 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted sm:w-auto"
        >
          <Plus size={17} aria-hidden="true" />
          Add Another Product
        </button>
        <p className="text-xs leading-relaxed text-slate-500">
          At least one product entry is required. Your values stay when you add or remove entries.
        </p>
      </div>
    </div>
  )
}
