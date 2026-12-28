import RFQField from './RFQField.jsx'
import RFQSectionHeading from './RFQSectionHeading.jsx'
import { countryOptions, unitOptions } from '../../data/rfqData.js'

export default function DeliveryRequirements({ values, errors, onChange, todayIso }) {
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
