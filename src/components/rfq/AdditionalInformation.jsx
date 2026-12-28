import RFQField from './RFQField.jsx'
import RFQSectionHeading from './RFQSectionHeading.jsx'
import { contactMethodOptions } from '../../data/rfqData.js'

export default function AdditionalInformation({ values, onChange }) {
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
