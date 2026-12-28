const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\+?[\d\s().-]+$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export const INITIAL_CUSTOMER = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  designation: '',
}

export const INITIAL_DELIVERY = {
  totalQuantity: '',
  deliveryUnit: '',
  deliveryDate: '',
  deliveryCountry: '',
  deliveryCity: '',
  packaging: '',
  deliveryNotes: '',
}

export const INITIAL_ADDITIONAL = {
  additionalNotes: '',
  preferredContactMethod: '',
  referenceNumber: '',
}

export const createProductEntry = (id) => ({
  id,
  category: '',
  productName: '',
  material: '',
  quantity: '',
  unit: '',
  dimensions: '',
  specifications: '',
  standard: '',
  surfaceFinish: '',
  additionalRequirements: '',
})

const isPositiveNumber = (value) => {
  const trimmed = String(value ?? '').trim()
  if (!trimmed) return false
  const number = Number(trimmed)
  return Number.isFinite(number) && number > 0
}

const isValidPhone = (value) => {
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, '')
  return PHONE_PATTERN.test(trimmed) && digits.length >= 7 && digits.length <= 15
}

export const getCustomerFieldError = (name, value) => {
  const trimmed = String(value ?? '').trim()

  switch (name) {
    case 'fullName':
      return trimmed ? '' : 'Please enter your full name.'
    case 'companyName':
      return trimmed ? '' : 'Please enter your company name.'
    case 'email':
      if (!trimmed) return 'Please enter your email address.'
      return EMAIL_PATTERN.test(trimmed) ? '' : 'Enter a valid email address.'
    case 'phone':
      if (!trimmed) return 'Please enter your phone number.'
      return isValidPhone(trimmed) ? '' : 'Enter a valid phone number (7-15 digits).'
    case 'country':
      return trimmed ? '' : 'Select your country.'
    case 'city':
      return trimmed ? '' : 'Please enter your city.'
    default:
      return ''
  }
}

export const validateCustomer = (customer) => {
  const errors = {}
  Object.keys(INITIAL_CUSTOMER).forEach((name) => {
    const error = getCustomerFieldError(name, customer[name])
    if (error) errors[name] = error
  })
  return errors
}

export const getProductFieldError = (field, value) => {
  const trimmed = String(value ?? '').trim()

  switch (field) {
    case 'category':
      return trimmed ? '' : 'Select a product category.'
    case 'productName':
      return trimmed ? '' : 'Select a product name.'
    case 'material':
      return trimmed ? '' : 'Enter the material requirement.'
    case 'quantity':
      return isPositiveNumber(value) ? '' : 'Enter a quantity greater than 0.'
    case 'unit':
      return trimmed ? '' : 'Select a unit of measurement.'
    default:
      return ''
  }
}

export const validateProducts = (products) => {
  const errors = {}
  products.forEach((product) => {
    const fields = ['category', 'material', 'quantity', 'unit']
    if (product.category) fields.push('productName')
    fields.forEach((field) => {
      const error = getProductFieldError(field, product[field])
      if (error) errors[`product-${product.id}-${field}`] = error
    })
  })
  return errors
}

export const getTodayIso = () => {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localTime.toISOString().slice(0, 10)
}

const isValidDeliveryDate = (value, todayIso) => {
  if (!DATE_PATTERN.test(value)) return false
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return false
  return value >= todayIso
}

export const getDeliveryFieldError = (name, value, todayIso) => {
  const trimmed = String(value ?? '').trim()

  switch (name) {
    case 'totalQuantity':
      return isPositiveNumber(value) ? '' : 'Enter a total quantity greater than 0.'
    case 'deliveryUnit':
      return trimmed ? '' : 'Select a unit of measurement.'
    case 'deliveryDate':
      if (!trimmed) return 'Select the required delivery date.'
      return isValidDeliveryDate(trimmed, todayIso)
        ? ''
        : 'Enter a valid delivery date from today onward.'
    case 'deliveryCountry':
      return trimmed ? '' : 'Select the delivery country.'
    case 'deliveryCity':
      return trimmed ? '' : 'Please enter the delivery city.'
    default:
      return ''
  }
}

export const validateDelivery = (delivery, todayIso) => {
  const errors = {}
  Object.keys(INITIAL_DELIVERY).forEach((name) => {
    const error = getDeliveryFieldError(name, delivery[name], todayIso)
    if (error) errors[name] = error
  })
  return errors
}

export const getFileExtension = (fileName) => {
  if (!fileName.includes('.')) return ''
  return fileName.split('.').pop().toLowerCase()
}

export const getAllowedExtensionsLabel = (allowedExtensions) =>
  allowedExtensions.map((extension) => extension.toUpperCase()).join(', ')

export const getFileError = (file, { allowedExtensions, maxFileSizeMb }) => {
  const extension = getFileExtension(file.name)
  if (!allowedExtensions.includes(extension)) {
    return `File type is not allowed. Use ${getAllowedExtensionsLabel(allowedExtensions)}.`
  }
  if (file.size === 0) return 'The file is empty.'
  if (file.size > maxFileSizeMb * 1024 * 1024) {
    return `File is larger than ${maxFileSizeMb} MB.`
  }
  return ''
}

export const validateUpload = (files) => {
  if (files.some((entry) => entry.error)) {
    return { files: 'Remove invalid files before continuing.' }
  }
  return {}
}

export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
