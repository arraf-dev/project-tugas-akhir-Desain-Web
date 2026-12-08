# Kontrak Integrasi Frontend A -> Frontend B

Dokumen ini merangkum seluruh data, rute, Context, hooks, utilitas, dan kontrak handler yang sudah disiapkan pada branch `frontend-a` sesuai **Blueprint Teknis Frontend Website Cafe Jawara**. Frontend B dapat langsung memperindah komponen presentasional, layout, styling Tailwind CSS, dan token `@theme` di `src/index.css` tanpa mengubah logika bisnis.

## 1. Struktur Rute (`src/App.jsx`)

| Rute | Halaman | Keterangan |
|---|---|---|
| `/` | `src/pages/Home.jsx` | Beranda interaktif, status operasional & kursi, widget input Mood Brew |
| `/products` | `src/pages/Products.jsx` | Katalog menu, filter kategori & harga, panel Mood Brew, modal detail produk |
| `/cart` | `src/pages/Cart.jsx` | Keranjang belanja, pemilihan area/meja, metode pembayaran, checkout |
| `/order-status` | `src/pages/OrderStatus.jsx` | Pelacakan pesanan dari `localStorage`, stepper 3 tahap, cetak struk |
| `/about` | `src/pages/About.jsx` | Profil Cafe Jawara FT UNY dan 3 kartu fasilitas |
| `/contact` | `src/pages/Contact.jsx` | Lokasi FT UNY, kanal komunikasi, dan form kritik/saran validasi real-time |
| `*` | `src/pages/NotFound.jsx` | Halaman 404 |

## 2. Data Katalog (`public/data/menu.json`)

Berisi 30 item resmi dari `Menu Cafe Jawara.pdf` dengan atribut:
`id`, `name`, `category` (`Kopi`, `Non-Kopi`, `Makanan Berat`, `Camilan`), `price`, `shortDesc`, `composition`, `image`, `variants`, `tags`, `flavorProfile`, `isFeatured`.

## 3. State Global & Kunci `localStorage`

- `jawara_cart`: daftar item keranjang (`{ cartKey, menuId, name, category, price, image, variant, note, qty }`)
- `jawara_active_order`: pesanan aktif (`{ orderCode, queueNumber, customerName, area, tableLabel, paymentMethod, items, totalPrice, createdAt, statusStep }`)
- `jawara_theme`: preferensi tema (`'light'` | `'dark'`)

## 4. Hooks & Handler yang Tersedia

- `useCart()` (`src/hooks/useCart.js`):
  - State: `cartItems`, `totalItems`, `totalPrice`, `tablesData`, `activeOrder`
  - Handler: `onAddToCart(item, variant, note)`, `onUpdateQty(cartKey, delta)`, `onUpdateNote(cartKey, newNote)`, `onClearCart()`, `onSubmitOrder(orderPayload)`, `setOrderStatusStep(step)`, `clearActiveOrder()`
- `useTheme()` (`src/hooks/useTheme.js`):
  - State: `darkMode`, `isDrawerOpen`, `isChatOpen`
  - Handler: `toggleDarkMode()`, `openDrawer()`, `closeDrawer()`, `toggleDrawer()`, `toggleChat()`, `closeChat()`
- `useMenu()` (`src/hooks/useMenu.js`):
  - State: `menu`, `status` (`loading` | `error` | `empty` | `success`), `isLoading`, `isError`, `isEmpty`, `isSuccess`, `errorMessage`, `retry()`
- `useOperationalStatus()` (`src/hooks/useOperationalStatus.js`):
  - State: `isOpen`, `statusLabel`, `hoursLabel`, `currentWibTime`
- `useOrderStatusTimer()` (`src/hooks/useOrderStatusTimer.js`):
  - State & Handler: `activeOrder`, `currentStep`, `setOrderStatusStep(step)`, `onPrintReceipt()`
- `useFeedbackForm()` (`src/hooks/useFeedbackForm.js`):
  - State: `feedbackForm`, `errors`, `touched`, `isValid`, `isSubmitted`, `lastSubmittedName`
  - Handler: `onChangeFeedback(field, value)`, `onBlurFeedback(field)`, `onSubmitFeedback(event)`, `onResetFeedback()`
