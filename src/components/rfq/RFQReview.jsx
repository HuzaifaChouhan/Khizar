import { Pencil } from 'lucide-react'
import RFQSectionHeading from './RFQSectionHeading.jsx'
import { formatFileSize } from './rfqValidation.js'

const displayValue = (value) => {
  const text = String(value ?? '').trim()
  return text || 'Not provided'
}

const formatQuantity = (quantity, unit) => `${quantity} ${unit}`.trim()

function ReviewRow({ label, value, preserveLines = false }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </dt>
      <dd
        className={`mt-1 break-words text-sm font-medium text-navy ${
          preserveLines ? 'whitespace-pre-line' : ''
        }`}
      >
        {displayValue(value)}
      </dd>
    </div>
  )
}

function ReviewBlock({ title, onEdit, editLabel, children }) {
  return (
    <section className="rounded-sm border border-slate-200 bg-mist p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-lg font-bold text-navy">{title}</h4>
        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-steel transition-colors duration-300 hover:border-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
        >
          <Pencil size={13} aria-hidden="true" />
          Edit
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default function RFQReview({
  customer,
  products,
  delivery,
  additional,
  files,
  onEdit,
}) {
  const customerLocation = [customer.city, customer.country].filter(Boolean).join(', ')
  const deliveryLocation = [delivery.deliveryCity, delivery.deliveryCountry]
    .filter(Boolean)
    .join(', ')

  return (
    <div>
      <RFQSectionHeading label="Step 5" title="Review Your Request">
        <p className="text-sm leading-relaxed text-slate-500">
          Check your details before submitting. Use Edit to change any section.
        </p>
      </RFQSectionHeading>

      <div className="mt-6 space-y-5">
        <ReviewBlock
          title="Customer Information"
          onEdit={() => onEdit(0)}
          editLabel="Edit customer information"
        >
          <dl className="grid gap-4 sm:grid-cols-2">
            <ReviewRow label="Full Name" value={customer.fullName} />
            <ReviewRow label="Company Name" value={customer.companyName} />
            <ReviewRow label="Email Address" value={customer.email} />
            <ReviewRow label="Phone Number" value={customer.phone} />
            <ReviewRow label="Location" value={customerLocation} />
            {customer.designation.trim() && (
              <ReviewRow label="Designation / Job Title" value={customer.designation} />
            )}
          </dl>
        </ReviewBlock>

        <ReviewBlock
          title="Product Requirements"
          onEdit={() => onEdit(1)}
          editLabel="Edit product requirements"
        >
          <div className="space-y-4">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="rounded-sm border border-slate-200 bg-white p-4"
              >
                <h5 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-steel">
                  Product {index + 1}
                </h5>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <ReviewRow label="Product Category" value={product.category} />
                  <ReviewRow label="Product Name" value={product.productName} />
                  <ReviewRow label="Material" value={product.material} />
                  <ReviewRow
                    label="Quantity"
                    value={formatQuantity(product.quantity, product.unit)}
                  />
                  <ReviewRow label="Dimensions" value={product.dimensions} />
                  <ReviewRow label="Standard / Grade" value={product.standard} />
                  <ReviewRow label="Surface Finish" value={product.surfaceFinish} />
                  <div className="sm:col-span-2">
                    <ReviewRow
                      label="Technical Specifications"
                      value={product.specifications}
                      preserveLines
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <ReviewRow
                      label="Additional Requirements"
                      value={product.additionalRequirements}
                      preserveLines
                    />
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </ReviewBlock>

        <ReviewBlock
          title="Quantity & Delivery Requirements"
          onEdit={() => onEdit(2)}
          editLabel="Edit quantity and delivery requirements"
        >
          <dl className="grid gap-4 sm:grid-cols-2">
            <ReviewRow
              label="Total Quantity"
              value={formatQuantity(delivery.totalQuantity, delivery.deliveryUnit)}
            />
            <ReviewRow label="Required Delivery Date" value={delivery.deliveryDate} />
            <ReviewRow label="Delivery Location" value={deliveryLocation} />
            <ReviewRow label="Packaging Requirements" value={delivery.packaging} />
            <div className="sm:col-span-2">
              <ReviewRow
                label="Additional Delivery Notes"
                value={delivery.deliveryNotes}
                preserveLines
              />
            </div>
          </dl>
        </ReviewBlock>

        <ReviewBlock
          title="Upload Technical Drawings"
          onEdit={() => onEdit(3)}
          editLabel="Edit uploaded technical drawings"
        >
          {files.length > 0 ? (
            <div>
              <ul className="space-y-2">
                {files.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-sm border border-slate-200 bg-white px-3 py-2.5 text-sm"
                  >
                    <span className="break-words font-medium text-navy">
                      {entry.file.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {formatFileSize(entry.file.size)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Files stay in your browser only. They are not uploaded to a server.
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No files attached.</p>
          )}
        </ReviewBlock>

        <ReviewBlock
          title="Additional Information"
          onEdit={() => onEdit(3)}
          editLabel="Edit additional information"
        >
          <dl className="grid gap-4 sm:grid-cols-2">
            <ReviewRow
              label="Preferred Contact Method"
              value={additional.preferredContactMethod}
            />
            <ReviewRow label="Reference Number" value={additional.referenceNumber} />
            <div className="sm:col-span-2">
              <ReviewRow
                label="Additional Notes"
                value={additional.additionalNotes}
                preserveLines
              />
            </div>
          </dl>
        </ReviewBlock>
      </div>
    </div>
  )
}
