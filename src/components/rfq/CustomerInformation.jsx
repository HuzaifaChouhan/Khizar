import RFQField from './RFQField.jsx'
import RFQSectionHeading from './RFQSectionHeading.jsx'
import { countryOptions } from '../../data/rfqData.js'

export default function CustomerInformation({ values, errors, onChange }) {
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
