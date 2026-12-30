import { Plus, Trash2 } from 'lucide-react'
import { contactMethodOptions, countryOptions, getProductNamesByCategory, productCategories, unitOptions } from '../../data/rfqData.js'
import { RFQField, RFQSectionHeading } from './RFQFields.jsx'

export function CustomerInformation({ values, errors, onChange }) {
  return (
    <div>
      <RFQSectionHeading label="Step 1" title="Customer Information" />

      <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-6">
        <RFQField
          id="fullName"
          label="Full Name"
          value={values.fullName}
          onChange={onChange}
          error={errors.fullName}
          autoComplete="name"
          placeholder="Enter your full name"
        />
        <RFQField
          id="companyName"
          label="Company Name"
          value={values.companyName}
          onChange={onChange}
          error={errors.companyName}
          autoComplete="organization"
          placeholder="Enter your company name"
        />
        <RFQField
          id="email"
          label="Email Address"
          type="email"
          inputMode="email"
          value={values.email}
          onChange={onChange}
          error={errors.email}
          autoComplete="email"
          placeholder="Enter your email address"
        />
        <RFQField
          id="phone"
          label="Phone Number"
          type="tel"
          inputMode="tel"
          value={values.phone}
          onChange={onChange}
          error={errors.phone}
          autoComplete="tel"
          placeholder="Enter your phone number"
        />
        <RFQField
          id="country"
          label="Country"
          options={countryOptions}
          selectPlaceholder="Select country"
          value={values.country}
          onChange={onChange}
          error={errors.country}
        />
        <RFQField
          id="city"
          label="City"
          value={values.city}
          onChange={onChange}
          error={errors.city}
          autoComplete="address-level2"
          placeholder="Enter your city"
        />
        <div className="sm:col-span-2">
          <RFQField
            id="designation"
            label="Designation / Job Title"
            optional
            value={values.designation}
            onChange={onChange}
            autoComplete="organization-title"
            placeholder="Enter your designation or job title"
          />
        </div>
      </div>
    </div>
  )
}

export function ProductRequirements({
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

function ProductEntryCard({
  product,
  index,
  errors,
  onChange,
  onRemove,
  canRemove,
}) {
  const productNames = getProductNamesByCategory(product.category)
  const errorFor = (field) => errors[`product-${product.id}-${field}`]
  const changeFor = (field) => (event) => onChange(product.id, field, event.target.value)

  return (
    <article className="rounded-sm border border-slate-200 bg-mist p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="font-display text-2xl font-extrabold leading-none text-gold-muted"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="font-display text-lg font-bold text-navy">Product {index + 1}</h4>
        </div>
        <button
          type="button"
          onClick={() => onRemove(product.id)}
          disabled={!canRemove}
          aria-label={
            canRemove
              ? `Remove product ${index + 1}`
              : `Product ${index + 1} cannot be removed because at least one product is required`
          }
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-steel transition-colors duration-300 hover:border-red-300 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-slate-200 disabled:hover:text-steel sm:min-h-0"
        >
          <Trash2 size={14} aria-hidden="true" />
          Remove
        </button>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-x-5">
        <RFQField
          id={`product-${product.id}-category`}
          label="Product Category"
          options={productCategories}
          selectPlaceholder="Select product category"
          value={product.category}
          onChange={changeFor('category')}
          error={errorFor('category')}
        />
        <RFQField
          id={`product-${product.id}-productName`}
          label="Product Name"
          options={productNames}
          selectPlaceholder={product.category ? 'Select product name' : 'Select category first'}
          disabled={!product.category}
          value={product.productName}
          onChange={changeFor('productName')}
          error={errorFor('productName')}
        />
        <RFQField
          id={`product-${product.id}-material`}
          label="Material"
          value={product.material}
          onChange={changeFor('material')}
          error={errorFor('material')}
          placeholder="Enter material requirement"
        />
        <RFQField
          id={`product-${product.id}-quantity`}
          label="Quantity"
          type="number"
          inputMode="decimal"
          min="0"
          value={product.quantity}
          onChange={changeFor('quantity')}
          error={errorFor('quantity')}
          placeholder="Enter quantity"
        />
        <RFQField
          id={`product-${product.id}-unit`}
          label="Unit of Measurement"
          options={unitOptions}
          selectPlaceholder="Select unit"
          value={product.unit}
          onChange={changeFor('unit')}
          error={errorFor('unit')}
        />
        <RFQField
          id={`product-${product.id}-dimensions`}
          label="Dimensions"
          optional
          value={product.dimensions}
          onChange={changeFor('dimensions')}
          placeholder="Enter dimensions"
        />
        <RFQField
          id={`product-${product.id}-standard`}
          label="Standard / Grade"
          optional
          value={product.standard}
          onChange={changeFor('standard')}
          placeholder="Enter standard or grade"
        />
        <RFQField
          id={`product-${product.id}-surfaceFinish`}
          label="Surface Finish"
          optional
          value={product.surfaceFinish}
          onChange={changeFor('surfaceFinish')}
          placeholder="Enter surface finish"
        />
        <div className="sm:col-span-2">
          <RFQField
            id={`product-${product.id}-specifications`}
            label="Technical Specifications"
            optional
            multiline
            rows={3}
            value={product.specifications}
            onChange={changeFor('specifications')}
            placeholder="Enter technical specifications"
          />
        </div>
        <div className="sm:col-span-2">
          <RFQField
            id={`product-${product.id}-additionalRequirements`}
            label="Additional Requirements"
            optional
            multiline
            rows={3}
            value={product.additionalRequirements}
            onChange={changeFor('additionalRequirements')}
            placeholder="Enter additional requirements"
          />
        </div>
      </div>
    </article>
  )
}

export function DeliveryRequirements({ values, errors, onChange, todayIso }) {
  return (
    <div>
      <RFQSectionHeading label="Step 3" title="Quantity & Delivery Requirements" />

      <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-6">
        <RFQField
          id="totalQuantity"
          label="Total Quantity"
          type="number"
          inputMode="decimal"
          min="0"
          value={values.totalQuantity}
          onChange={onChange}
          error={errors.totalQuantity}
          placeholder="Enter total quantity"
        />
        <RFQField
          id="deliveryUnit"
          label="Unit of Measurement"
          options={unitOptions}
          selectPlaceholder="Select unit"
          value={values.deliveryUnit}
          onChange={onChange}
          error={errors.deliveryUnit}
        />
        <RFQField
          id="deliveryDate"
          label="Required Delivery Date"
          type="date"
          min={todayIso}
          value={values.deliveryDate}
          onChange={onChange}
          error={errors.deliveryDate}
        />
        <RFQField
          id="deliveryCountry"
          label="Delivery Country"
          options={countryOptions}
          selectPlaceholder="Select delivery country"
          value={values.deliveryCountry}
          onChange={onChange}
          error={errors.deliveryCountry}
        />
        <RFQField
          id="deliveryCity"
          label="Delivery City"
          value={values.deliveryCity}
          onChange={onChange}
          error={errors.deliveryCity}
          autoComplete="address-level2"
          placeholder="Enter delivery city"
        />
        <RFQField
          id="packaging"
          label="Packaging Requirements"
          optional
          value={values.packaging}
          onChange={onChange}
          placeholder="Enter packaging requirements"
        />
        <div className="sm:col-span-2">
          <RFQField
            id="deliveryNotes"
            label="Additional Delivery Notes"
            optional
            multiline
            rows={4}
            value={values.deliveryNotes}
            onChange={onChange}
            placeholder="Enter delivery notes"
          />
        </div>
      </div>
    </div>
  )
}

export function AdditionalInformation({ values, onChange }) {
  return (
    <div>
      <RFQSectionHeading label="Step 4" title="Additional Information" />

      <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-x-6">
        <div className="sm:col-span-2">
          <RFQField
            id="additionalNotes"
            label="Additional Notes"
            optional
            multiline
            rows={5}
            value={values.additionalNotes}
            onChange={onChange}
            placeholder="Share any extra requirements"
          />
        </div>
        <RFQField
          id="preferredContactMethod"
          label="Preferred Contact Method"
          options={contactMethodOptions}
          selectPlaceholder="Select contact method"
          optional
          value={values.preferredContactMethod}
          onChange={onChange}
        />
        <RFQField
          id="referenceNumber"
          label="Reference Number"
          optional
          value={values.referenceNumber}
          onChange={onChange}
          placeholder="Enter your reference number"
        />
      </div>
    </div>
  )
}