const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateFeedbackField(field, value) {
  const trimmed = String(value ?? '').trim()

  if (field === 'name') {
    if (!trimmed) return 'Nama wajib diisi.'
    if (trimmed.length < 2) return 'Nama minimal 2 karakter.'
    return ''
  }

  if (field === 'email') {
    if (!trimmed) return 'Email wajib diisi.'
    if (!EMAIL_REGEX.test(trimmed)) return 'Format email tidak valid.'
    return ''
  }

  if (field === 'message') {
    if (!trimmed) return 'Kritik dan saran wajib diisi.'
    if (trimmed.length < 10) return 'Kritik dan saran minimal 10 karakter.'
    return ''
  }

  return ''
}

export function validateFeedbackForm(form) {
  const errors = {
    name: validateFeedbackField('name', form?.name),
    email: validateFeedbackField('email', form?.email),
    message: validateFeedbackField('message', form?.message),
  }

  const isValid = !errors.name && !errors.email && !errors.message
  return { errors, isValid }
}

export function validateCheckout({ customerName, area, selectedTableId, paymentMethod, cartItems }) {
  const errors = {}

  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    errors.cart = 'Keranjang masih kosong. Tambahkan menu terlebih dahulu.'
  }

  const trimmedName = String(customerName ?? '').trim()
  if (!trimmedName) {
    errors.customerName = 'Nama pemesan wajib diisi.'
  } else if (trimmedName.length < 2) {
    errors.customerName = 'Nama pemesan minimal 2 karakter.'
  }

  if (!area) {
    errors.area = 'Pilih area pemesanan terlebih dahulu.'
  } else if (area !== 'pickup' && !selectedTableId) {
    errors.table = 'Pilih nomor meja yang masih kosong.'
  }

  if (!paymentMethod) {
    errors.paymentMethod = 'Pilih metode pembayaran terlebih dahulu.'
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  }
}
