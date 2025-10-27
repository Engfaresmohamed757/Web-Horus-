// Global variables
let mouseX = 0, mouseY = 0;
let scrollY = 0;
let scene, camera, renderer, controls;
let threeJSInitialized = false;

// Internationalization
const translations = {
    en: {
        home: "Home",
        products: "Products", 
        about: "About",
        contact: "Contact",
        premiumFashion: "PREMIUM FASHION COLLECTION",
        experienceFuture: "Experience the future of online shopping",
        exclusiveCollection: "EXCLUSIVE COLLECTION",
        discoverLatest: "Discover our latest premium fashion line",
        shopNow: "Shop Now",
        fastShipping: "Fast Shipping",
        freeWorldwide: "Free worldwide delivery",
        securePayment: "Secure Payment",
        secureTransactions: "100% secure transactions",
        easyReturns: "Easy Returns",
        returnPolicy: "30-day return policy",
        ourCollection: "Our Collection",
        shoppingCart: "Shopping Cart",
        total: "Total",
        clearCart: "Clear Cart",
        checkout: "Checkout",
        adminPanel: "Admin Panel",
        manageProducts: "Manage Products",
        productName: "Product Name",
        price: "Price",
        imageUrl: "Image URL",
        description: "Description",
        addProduct: "Add Product",
        orderManagement: "Order Management",
        paymentMethods: "Payment Methods",
        configure: "Configure",
        fullName: "Full Name",
        email: "Email",
        address: "Address",
        paymentMethod: "Payment Method",
        cardNumber: "Card Number",
        cancel: "Cancel",
        placeOrder: "Place Order",
        cartEmpty: "Your cart is empty",
        productAdded: "Product added to cart!",
        cartCleared: "Cart cleared!",
        orderPlaced: "Order placed successfully!",
        fillRequired: "Please fill in all required fields!",
        cartEmptyCheckout: "Your cart is empty!",
        productGallery: "Product Gallery",
        allProducts: "All Products",
        tshirts: "T-Shirts",
        jeans: "Jeans",
        dresses: "Dresses",
        jackets: "Jackets",
        viewDetails: "View Details",
        addToWishlist: "Add to Wishlist",
        specifications: "Specifications",
        material: "Material",
        size: "Size",
        color: "Color",
        care: "Care",
        quantity: "Quantity",
        reviews: "reviews"
    },
    ar: {
        home: "الرئيسية",
        products: "المنتجات",
        about: "من نحن", 
        contact: "اتصل بنا",
        premiumFashion: "مجموعة الأزياء الراقية",
        experienceFuture: "اختبر مستقبل التسوق الإلكتروني",
        exclusiveCollection: "المجموعة الحصرية",
        discoverLatest: "اكتشف أحدث خط أزياء راقي",
        shopNow: "تسوق الآن",
        fastShipping: "شحن سريع",
        freeWorldwide: "توصيل مجاني عالمياً",
        securePayment: "دفع آمن",
        secureTransactions: "معاملات آمنة 100%",
        easyReturns: "إرجاع سهل",
        returnPolicy: "سياسة إرجاع 30 يوم",
        ourCollection: "مجموعتنا",
        shoppingCart: "سلة التسوق",
        total: "المجموع",
        clearCart: "مسح السلة",
        checkout: "الدفع",
        adminPanel: "لوحة الإدارة",
        manageProducts: "إدارة المنتجات",
        productName: "اسم المنتج",
        price: "السعر",
        imageUrl: "رابط الصورة",
        description: "الوصف",
        addProduct: "إضافة منتج",
        orderManagement: "إدارة الطلبات",
        paymentMethods: "طرق الدفع",
        configure: "تكوين",
        fullName: "الاسم الكامل",
        email: "البريد الإلكتروني",
        address: "العنوان",
        paymentMethod: "طريقة الدفع",
        cardNumber: "رقم البطاقة",
        cancel: "إلغاء",
        placeOrder: "تأكيد الطلب",
        cartEmpty: "سلة التسوق فارغة",
        productAdded: "تم إضافة المنتج للسلة!",
        cartCleared: "تم مسح السلة!",
        orderPlaced: "تم تأكيد الطلب بنجاح!",
        fillRequired: "يرجى ملء جميع الحقول المطلوبة!",
        cartEmptyCheckout: "سلة التسوق فارغة!",
        productGallery: "معرض المنتجات",
        allProducts: "جميع المنتجات",
        tshirts: "قمصان",
        jeans: "بناطيل",
        dresses: "فساتين",
        jackets: "جاكيتات",
        viewDetails: "عرض التفاصيل",
        addToWishlist: "إضافة للمفضلة",
        specifications: "المواصفات",
        material: "المادة",
        size: "المقاس",
        color: "اللون",
        care: "العناية",
        quantity: "الكمية",
        reviews: "تقييم"
    },
    es: {
        home: "Inicio",
        products: "Productos",
        about: "Acerca de",
        contact: "Contacto",
        premiumFashion: "COLECCIÓN DE MODA PREMIUM",
        experienceFuture: "Experimenta el futuro de las compras online",
        exclusiveCollection: "COLECCIÓN EXCLUSIVA",
        discoverLatest: "Descubre nuestra última línea de moda premium",
        shopNow: "Comprar Ahora",
        fastShipping: "Envío Rápido",
        freeWorldwide: "Entrega gratuita mundial",
        securePayment: "Pago Seguro",
        secureTransactions: "Transacciones 100% seguras",
        easyReturns: "Devoluciones Fáciles",
        returnPolicy: "Política de devolución de 30 días",
        ourCollection: "Nuestra Colección",
        shoppingCart: "Carrito de Compras",
        total: "Total",
        clearCart: "Vaciar Carrito",
        checkout: "Finalizar Compra",
        adminPanel: "Panel de Administración",
        manageProducts: "Gestionar Productos",
        productName: "Nombre del Producto",
        price: "Precio",
        imageUrl: "URL de Imagen",
        description: "Descripción",
        addProduct: "Agregar Producto",
        orderManagement: "Gestión de Pedidos",
        paymentMethods: "Métodos de Pago",
        configure: "Configurar",
        fullName: "Nombre Completo",
        email: "Correo Electrónico",
        address: "Dirección",
        paymentMethod: "Método de Pago",
        cardNumber: "Número de Tarjeta",
        cancel: "Cancelar",
        placeOrder: "Realizar Pedido",
        cartEmpty: "Tu carrito está vacío",
        productAdded: "¡Producto agregado al carrito!",
        cartCleared: "¡Carrito vaciado!",
        orderPlaced: "¡Pedido realizado con éxito!",
        fillRequired: "¡Por favor completa todos los campos requeridos!",
        cartEmptyCheckout: "¡Tu carrito está vacío!",
        productGallery: "Galería de Productos",
        allProducts: "Todos los Productos",
        tshirts: "Camisetas",
        jeans: "Jeans",
        dresses: "Vestidos",
        jackets: "Chaquetas",
        viewDetails: "Ver Detalles",
        addToWishlist: "Agregar a Favoritos",
        specifications: "Especificaciones",
        material: "Material",
        size: "Talla",
        color: "Color",
        care: "Cuidado",
        quantity: "Cantidad",
        reviews: "reseñas"
    },
    fr: {
        home: "Accueil",
        products: "Produits",
        about: "À Propos",
        contact: "Contact",
        premiumFashion: "COLLECTION DE MODE PREMIUM",
        experienceFuture: "Découvrez l'avenir du shopping en ligne",
        exclusiveCollection: "COLLECTION EXCLUSIVE",
        discoverLatest: "Découvrez notre dernière ligne de mode premium",
        shopNow: "Acheter Maintenant",
        fastShipping: "Livraison Rapide",
        freeWorldwide: "Livraison gratuite mondiale",
        securePayment: "Paiement Sécurisé",
        secureTransactions: "Transactions 100% sécurisées",
        easyReturns: "Retours Faciles",
        returnPolicy: "Politique de retour de 30 jours",
        ourCollection: "Notre Collection",
        shoppingCart: "Panier d'Achat",
        total: "Total",
        clearCart: "Vider le Panier",
        checkout: "Finaliser la Commande",
        adminPanel: "Panneau d'Administration",
        manageProducts: "Gérer les Produits",
        productName: "Nom du Produit",
        price: "Prix",
        imageUrl: "URL de l'Image",
        description: "Description",
        addProduct: "Ajouter un Produit",
        orderManagement: "Gestion des Commandes",
        paymentMethods: "Méthodes de Paiement",
        configure: "Configurer",
        fullName: "Nom Complet",
        email: "E-mail",
        address: "Adresse",
        paymentMethod: "Méthode de Paiement",
        cardNumber: "Numéro de Carte",
        cancel: "Annuler",
        placeOrder: "Passer la Commande",
        cartEmpty: "Votre panier est vide",
        productAdded: "Produit ajouté au panier !",
        cartCleared: "Panier vidé !",
        orderPlaced: "Commande passée avec succès !",
        fillRequired: "Veuillez remplir tous les champs requis !",
        cartEmptyCheckout: "Votre panier est vide !",
        productGallery: "Galerie de Produits",
        allProducts: "Tous les Produits",
        tshirts: "T-shirts",
        jeans: "Jeans",
        dresses: "Robes",
        jackets: "Vestes",
        viewDetails: "Voir les Détails",
        addToWishlist: "Ajouter aux Favoris",
        specifications: "Spécifications",
        material: "Matériau",
        size: "Taille",
        color: "Couleur",
        care: "Entretien",
        quantity: "Quantité",
        reviews: "avis"
    },
    de: {
        home: "Startseite",
        products: "Produkte",
        about: "Über Uns",
        contact: "Kontakt",
        premiumFashion: "PREMIUM MODE KOLLEKTION",
        experienceFuture: "Erleben Sie die Zukunft des Online-Shoppings",
        exclusiveCollection: "EXKLUSIVE KOLLEKTION",
        discoverLatest: "Entdecken Sie unsere neueste Premium-Modlinie",
        shopNow: "Jetzt Einkaufen",
        fastShipping: "Schneller Versand",
        freeWorldwide: "Kostenlose weltweite Lieferung",
        securePayment: "Sichere Zahlung",
        secureTransactions: "100% sichere Transaktionen",
        easyReturns: "Einfache Rücksendungen",
        returnPolicy: "30-Tage-Rückgaberichtlinie",
        ourCollection: "Unsere Kollektion",
        shoppingCart: "Einkaufswagen",
        total: "Gesamt",
        clearCart: "Warenkorb Leeren",
        checkout: "Zur Kasse",
        adminPanel: "Admin-Panel",
        manageProducts: "Produkte Verwalten",
        productName: "Produktname",
        price: "Preis",
        imageUrl: "Bild-URL",
        description: "Beschreibung",
        addProduct: "Produkt Hinzufügen",
        orderManagement: "Bestellverwaltung",
        paymentMethods: "Zahlungsmethoden",
        configure: "Konfigurieren",
        fullName: "Vollständiger Name",
        email: "E-Mail",
        address: "Adresse",
        paymentMethod: "Zahlungsmethode",
        cardNumber: "Kartennummer",
        cancel: "Abbrechen",
        placeOrder: "Bestellung Aufgeben",
        cartEmpty: "Ihr Warenkorb ist leer",
        productAdded: "Produkt zum Warenkorb hinzugefügt!",
        cartCleared: "Warenkorb geleert!",
        orderPlaced: "Bestellung erfolgreich aufgegeben!",
        fillRequired: "Bitte füllen Sie alle erforderlichen Felder aus!",
        cartEmptyCheckout: "Ihr Warenkorb ist leer!",
        productGallery: "Produktgalerie",
        allProducts: "Alle Produkte",
        tshirts: "T-Shirts",
        jeans: "Jeans",
        dresses: "Kleider",
        jackets: "Jacken",
        viewDetails: "Details Anzeigen",
        addToWishlist: "Zu Favoriten Hinzufügen",
        specifications: "Spezifikationen",
        material: "Material",
        size: "Größe",
        color: "Farbe",
        care: "Pflege",
        quantity: "Menge",
        reviews: "Bewertungen"
    }
};

// Additional translations for dynamic messages
const messageTranslations = {
    en: {
        productAdded: "Product added to cart!",
        cartCleared: "Cart cleared!",
        orderPlaced: "Order placed successfully!",
        fillRequired: "Please fill in all required fields!",
        cartEmpty: "Your cart is empty!",
        productRemoved: "Product removed!",
        noOrders: "No orders yet",
        productAddedSuccess: "Product added successfully!",
        productRemovedSuccess: "Product removed!",
        imageUploadError: "Please select only image files",
        imageUrlError: "Please enter a valid URL",
        imageUploadSuccess: "image(s) ready",
        addImageRequired: "Please add at least one image for the product",
        addToWishlist: "Add to Wishlist"
    },
    ar: {
        productAdded: "تم إضافة المنتج للسلة!",
        cartCleared: "تم مسح السلة!",
        orderPlaced: "تم تأكيد الطلب بنجاح!",
        fillRequired: "يرجى ملء جميع الحقول المطلوبة!",
        cartEmpty: "سلة التسوق فارغة!",
        productRemoved: "تم حذف المنتج!",
        noOrders: "لا توجد طلبات بعد",
        productAddedSuccess: "تم إضافة المنتج بنجاح!",
        productRemovedSuccess: "تم حذف المنتج!",
        imageUploadError: "يرجى اختيار ملفات صور فقط",
        imageUrlError: "يرجى إدخال رابط صحيح",
        imageUploadSuccess: "صورة(ات) جاهزة",
        addImageRequired: "يرجى إضافة صورة واحدة على الأقل للمنتج",
        addToWishlist: "إضافة للمفضلة"
    },
    es: {
        productAdded: "¡Producto agregado al carrito!",
        cartCleared: "¡Carrito vaciado!",
        orderPlaced: "¡Pedido realizado con éxito!",
        fillRequired: "¡Por favor completa todos los campos requeridos!",
        cartEmpty: "¡Tu carrito está vacío!",
        productRemoved: "¡Producto eliminado!",
        noOrders: "Aún no hay pedidos",
        productAddedSuccess: "¡Producto agregado con éxito!",
        productRemovedSuccess: "¡Producto eliminado!",
        imageUploadError: "Por favor selecciona solo archivos de imagen",
        imageUrlError: "Por favor ingresa una URL válida",
        imageUploadSuccess: "imagen(es) lista(s)",
        addImageRequired: "Por favor agrega al menos una imagen para el producto",
        addToWishlist: "Agregar a Favoritos"
    },
    fr: {
        productAdded: "Produit ajouté au panier !",
        cartCleared: "Panier vidé !",
        orderPlaced: "Commande passée avec succès !",
        fillRequired: "Veuillez remplir tous les champs requis !",
        cartEmpty: "Votre panier est vide !",
        productRemoved: "Produit supprimé !",
        noOrders: "Aucune commande pour le moment",
        productAddedSuccess: "Produit ajouté avec succès !",
        productRemovedSuccess: "Produit supprimé !",
        imageUploadError: "Veuillez sélectionner uniquement des fichiers image",
        imageUrlError: "Veuillez entrer une URL valide",
        imageUploadSuccess: "image(s) prête(s)",
        addImageRequired: "Veuillez ajouter au moins une image pour le produit",
        addToWishlist: "Ajouter aux Favoris"
    },
    de: {
        productAdded: "Produkt zum Warenkorb hinzugefügt!",
        cartCleared: "Warenkorb geleert!",
        orderPlaced: "Bestellung erfolgreich aufgegeben!",
        fillRequired: "Bitte füllen Sie alle erforderlichen Felder aus!",
        cartEmpty: "Ihr Warenkorb ist leer!",
        productRemoved: "Produkt entfernt!",
        noOrders: "Noch keine Bestellungen",
        productAddedSuccess: "Produkt erfolgreich hinzugefügt!",
        productRemovedSuccess: "Produkt entfernt!",
        imageUploadError: "Bitte wählen Sie nur Bilddateien aus",
        imageUrlError: "Bitte geben Sie eine gültige URL ein",
        imageUploadSuccess: "Bild(er) bereit",
        addImageRequired: "Bitte fügen Sie mindestens ein Bild für das Produkt hinzu",
        addToWishlist: "Zu Favoriten hinzufügen"
    }
};

let currentLanguage = 'en';

// E-commerce data
let products = [
    {
        id: 1,
        name: "Premium T-Shirt",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&auto=format",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&auto=format"
        ],
        description: "High-quality cotton t-shirt with modern design and premium comfort. Made from 100% organic cotton for ultimate softness and durability.",
        category: "tshirt",
        material: "100% Organic Cotton",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Blue", "Gray"],
        care: "Machine Wash Cold",
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "Designer Jeans",
        price: 399.99,
        originalPrice: 499.99,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop&auto=format",
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop&auto=format"
        ],
        description: "Classic denim jeans with perfect fit and contemporary style. Premium denim with stretch for comfort and style.",
        category: "jeans",
        material: "98% Cotton, 2% Elastane",
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Dark Blue", "Light Blue", "Black"],
        care: "Machine Wash Cold, Hang Dry",
        rating: 4.6,
        reviews: 89
    },
    {
        id: 3,
        name: "Elegant Dress",
        price: 599.99,
        originalPrice: 799.99,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&auto=format",
        images: [
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop&auto=format"
        ],
        description: "Beautiful evening dress for special occasions and elegant events. Sophisticated design with premium materials.",
        category: "dress",
        material: "100% Silk",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Black", "Navy", "Red", "Emerald"],
        care: "Dry Clean Only",
        rating: 4.9,
        reviews: 156
    },
    {
        id: 4,
        name: "Sport Jacket",
        price: 799.99,
        originalPrice: 999.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&auto=format",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&auto=format",
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop&auto=format"
        ],
        description: "Professional blazer for business meetings and formal occasions. Tailored fit with premium wool blend.",
        category: "jacket",
        material: "70% Wool, 30% Polyester",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Navy", "Charcoal", "Black"],
        care: "Dry Clean Only",
        rating: 4.7,
        reviews: 98
    }
];

let cart = [];
let orders = [];
let orderIdCounter = 1;
let uploadedImages = [];
let imageUrls = [];
let reviews = [];
let reviewIdCounter = 1;

// Mock reviews data
const mockReviews = [
    {
        id: 1,
        reviewerName: "Sarah Johnson",
        rating: 5,
        text: "Amazing quality! The fabric is so soft and comfortable. Fast shipping too!",
        date: new Date('2024-01-15'),
        productId: 1
    },
    {
        id: 2,
        reviewerName: "Michael Chen",
        rating: 5,
        text: "Best purchase this year! Perfect fit and excellent customer service.",
        date: new Date('2024-01-20'),
        productId: 2
    },
    {
        id: 3,
        reviewerName: "Emma Wilson",
        rating: 4,
        text: "Great design and quality. Would definitely order again. Highly recommend!",
        date: new Date('2024-02-01'),
        productId: 3
    },
    {
        id: 4,
        reviewerName: "David Brown",
        rating: 5,
        text: "Outstanding service! The product exceeded my expectations. Worth every penny!",
        date: new Date('2024-02-10'),
        productId: 4
    }
];

reviews = mockReviews;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize video and media from config
    if (window.siteConfig) {
        initializeMediaFromConfig();
    }
    
    loadLanguagePreference(); // Load saved language first
    initialize3DScene(); // Initialize 3D scene
    initializeEventListeners();
    loadProducts();
    loadGallery();
    loadReviews(); // Load customer reviews
    setupScrollAnimations();
    updateLanguage();
    initializeBackend();
});

// Initialize media from config
function initializeMediaFromConfig() {
    console.log('Initializing media from config...');
    
    // Load video if available
    const video = document.getElementById('backgroundVideo');
    if (video && window.siteConfig && window.siteConfig.video && window.siteConfig.video.url) {
        const source = video.querySelector('source');
        if (source) {
            source.src = window.siteConfig.video.url;
            video.load();
            
            // Add event listeners for video
            video.addEventListener('loadeddata', function() {
                console.log('Video loaded successfully:', window.siteConfig.video.url);
                video.play().catch(e => console.log('Video autoplay prevented:', e));
            });
            
            video.addEventListener('error', function() {
                console.warn('Video failed to load, using fallback');
            });
        }
    }
    
    // Load logo if available
    const logo = document.querySelector('.site-logo');
    if (logo && window.siteConfig && window.siteConfig.logo && window.siteConfig.logo.url) {
        logo.src = window.siteConfig.logo.url;
        logo.onload = function() {
            console.log('Logo loaded successfully:', window.siteConfig.logo.url);
        };
        logo.onerror = function() {
            console.warn('Logo failed to load:', window.siteConfig.logo.url);
        };
    }
}

// Initialize backend functionality
function initializeBackend() {
    console.log('Backend initialized');
    // Load all data from localStorage
    loadCartFromStorage();
    loadOrdersFromStorage();
    loadSavedReviews();
    loadProductsFromStorage();
    // Initialize admin panel
    initializeAdminPanel();
    // Setup form handlers
    setupFormHandlers();
}

// Load cart from localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('horus-cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCartUI();
        } catch (e) {
            console.error('Error loading cart:', e);
        }
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('horus-cart', JSON.stringify(cart));
}

// Initialize admin panel
function initializeAdminPanel() {
    console.log('Admin panel initialized');
}

// Setup form handlers
function setupFormHandlers() {
    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    // Review form
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmit);
    }
    
    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
}

// Handle product form submission
function handleProductSubmit(event) {
    event.preventDefault();
    console.log('Product form submitted');
    // Product submission is already handled in addProduct function
}

// Handle review form submission
function handleReviewSubmit(event) {
    event.preventDefault();
    console.log('Review form submitted');
    // Review submission is already handled in submitReview function
}

// Handle checkout form submission
function handleCheckoutSubmit(event) {
    event.preventDefault();
    console.log('Checkout form submitted');
    // Checkout submission is already handled in confirmOrder function
}

// Initialize 3D Scene - Disabled, using high-quality images instead
function initialize3DScene() {
    // Using high-quality product images instead of 3D
    // Images are loaded via HTML
}

// Event Listeners
function initializeEventListeners() {
    // Mouse movement
    document.addEventListener('mousemove', onMouseMove);
    
    // Scroll
    window.addEventListener('scroll', onScroll);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', smoothScroll);
    });
    
    // Buttons
    document.getElementById('exploreBtn').addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
    
    document.getElementById('cartBtn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    
    document.getElementById('adminBtn').addEventListener('click', openAdmin);
    document.getElementById('closeAdmin').addEventListener('click', closeAdmin);
    
    document.getElementById('checkoutBtn').addEventListener('click', openCheckout);
    document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
    document.getElementById('cancelCheckout').addEventListener('click', closeCheckout);
    
    document.getElementById('confirmOrder').addEventListener('click', confirmOrder);
    document.getElementById('clearCart').addEventListener('click', clearCart);
    
    // Admin tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', switchTab);
    });
    
    // Product form
    document.getElementById('productForm').addEventListener('submit', addProduct);
    
    // Image upload handlers
    document.getElementById('productImageFile').addEventListener('change', handleFileUpload);
    document.getElementById('productImageUrl').addEventListener('input', handleUrlInput);
    document.querySelectorAll('input[name="imageSource"]').forEach(radio => {
        radio.addEventListener('change', toggleImageSource);
    });
    
    // Language selector
    document.getElementById('languageSelect').addEventListener('change', changeLanguage);
    
    // Gallery filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', filterGallery);
    });
    
    // Product details modal
    document.getElementById('closeProductDetails').addEventListener('click', closeProductDetails);
    document.getElementById('addToCartFromDetails').addEventListener('click', addToCartFromDetails);
    document.getElementById('addToWishlist').addEventListener('click', addToWishlist);
    
    // Review modal
    document.getElementById('addReviewBtn').addEventListener('click', openReviewModal);
    document.getElementById('closeReviewModal').addEventListener('click', closeReviewModal);
    document.getElementById('reviewForm').addEventListener('submit', submitReview);
    
    // Product options
    document.getElementById('decreaseQty').addEventListener('click', decreaseQuantity);
    document.getElementById('increaseQty').addEventListener('click', increaseQuantity);
    
    // Size and color selectors
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', selectSize);
    });
    
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', selectColor);
    });
}

// Mouse movement handler
function onMouseMove(event) {
    mouseX = (event.clientX - window.innerWidth / 2);
    mouseY = (event.clientY - window.innerHeight / 2);
}

// Scroll handler
function onScroll() {
    scrollY = window.scrollY;
}

// Window resize handler - no longer needed for 3D scenes

// Smooth scrolling
function smoothScroll(event) {
    event.preventDefault();
    const targetId = event.target.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
}

// Language functions
function changeLanguage(event) {
    currentLanguage = event.target.value;
    updateLanguage();
}

function updateLanguage() {
    const t = translations[currentLanguage];
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        const keys = ['home', 'products', 'about', 'contact'];
        link.textContent = t[keys[index]];
    });
    
    // Update hero section
    document.querySelector('.product-title').textContent = t.premiumFashion;
    document.querySelector('.product-subtitle').textContent = t.experienceFuture;
    document.querySelector('.cta-section h3').textContent = t.exclusiveCollection;
    document.querySelector('.cta-section p').textContent = t.discoverLatest;
    document.getElementById('exploreBtn').textContent = t.shopNow;
    
    // Update features
    const features = document.querySelectorAll('.feature');
    const featureKeys = ['fastShipping', 'securePayment', 'easyReturns'];
    const featureSubKeys = ['freeWorldwide', 'secureTransactions', 'returnPolicy'];
    
    features.forEach((feature, index) => {
        feature.querySelector('h4').textContent = t[featureKeys[index]];
        feature.querySelector('p').textContent = t[featureSubKeys[index]];
    });
    
    // Update section titles
    document.querySelector('#products .section-title').textContent = t.ourCollection;
    document.getElementById('galleryTitle').textContent = t.productGallery;
    
    // Update gallery filter buttons
    document.getElementById('allProductsBtn').textContent = t.allProducts;
    document.getElementById('tshirtsBtn').textContent = t.tshirts;
    document.getElementById('jeansBtn').textContent = t.jeans;
    document.getElementById('dressesBtn').textContent = t.dresses;
    document.getElementById('jacketsBtn').textContent = t.jackets;
    
    // Update modal texts
    document.querySelector('#cartModal .modal-header h3').textContent = t.shoppingCart;
    document.querySelector('#cartModal .cart-total h4').textContent = t.total + ': $';
    document.querySelector('#cartModal .btn-secondary').textContent = t.clearCart;
    document.querySelector('#cartModal .btn-primary').textContent = t.checkout;
    
    // Update admin panel
    document.querySelector('#adminModal .modal-header h3').textContent = t.adminPanel;
    document.querySelector('#productsTab h4').textContent = t.manageProducts;
    document.querySelector('#ordersTab h4').textContent = t.orderManagement;
    document.querySelector('#paymentsTab h4').textContent = t.paymentMethods;
    
    // Update checkout form
    document.querySelector('#checkoutModal .modal-header h3').textContent = t.checkout;
    document.querySelector('#checkoutModal .btn-secondary').textContent = t.cancel;
    document.querySelector('#checkoutModal .btn-primary').textContent = t.placeOrder;
    
    // Update form labels
    document.querySelector('#productName').placeholder = t.productName;
    document.querySelector('#productPrice').placeholder = t.price;
    document.querySelector('#productImage').placeholder = t.imageUrl;
    document.querySelector('#productDescription').placeholder = t.description;
    document.querySelector('#productForm button').textContent = t.addProduct;
    
    // Update checkout form labels
    const checkoutLabels = document.querySelectorAll('#checkoutForm label');
    const checkoutKeys = ['fullName', 'email', 'address', 'paymentMethod', 'cardNumber'];
    checkoutLabels.forEach((label, index) => {
        label.textContent = t[checkoutKeys[index]];
    });
}

// Load products into the grid
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-price">$${product.price}</div>
        <div class="product-actions">
            <button class="btn btn-primary" onclick="addToCart(${product.id})">${translations[currentLanguage].shopNow}</button>
            <button class="btn btn-secondary" onclick="viewProduct(${product.id})">View</button>
        </div>
    `;
    return card;
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartUI();
        saveCartToStorage(); // Save to localStorage
        showMessage(translations[currentLanguage].productAdded, 'success');
    }
}

// Update cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = `<p>${translations[currentLanguage].cartEmpty}</p>`;
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        updateCartUI();
        saveCartToStorage(); // Save to localStorage
    }
}

// Clear cart
function clearCart() {
    cart = [];
    updateCartUI();
    saveCartToStorage(); // Save to localStorage
    showMessage(translations[currentLanguage].cartCleared, 'success');
}

// Modal functions
function openCart() {
    updateCartUI();
    document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

function openAdmin() {
    loadAdminProducts();
    loadOrders();
    document.getElementById('adminModal').classList.add('active');
}

function closeAdmin() {
    document.getElementById('adminModal').classList.remove('active');
}

function openCheckout() {
    if (cart.length === 0) {
        showMessage(translations[currentLanguage].cartEmptyCheckout, 'error');
        return;
    }
    closeCart();
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

// Admin functions
function switchTab(event) {
    const tabName = event.target.dataset.tab;
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(tabName + 'Tab').classList.add('active');
}

function loadAdminProducts() {
    const adminProductsList = document.getElementById('adminProductsList');
    adminProductsList.innerHTML = '';
    
    products.forEach(product => {
        const productItem = document.createElement('div');
        productItem.className = 'admin-product-item';
        productItem.innerHTML = `
            <div>
                <strong>${product.name}</strong> - $${product.price}
            </div>
            <button class="btn btn-small btn-secondary" onclick="removeProduct(${product.id})">Remove</button>
        `;
        adminProductsList.appendChild(productItem);
    });
}

function addProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    
    // Get images from upload
    const images = getImageData();
    
    if (images.length === 0) {
        showMessage('addImageRequired', 'error');
        return;
    }
    
    const newProduct = {
        id: products.length + 1,
        name,
        price,
        originalPrice: price * 1.25, // 25% markup for original price
        image: images[0], // First image as main image
        images: images,
        description,
        category: 'tshirt', // Default category, can be made dynamic
        material: '100% Cotton', // Default material
        sizes: ['S', 'M', 'L', 'XL'], // Default sizes
        colors: ['Black', 'White'], // Default colors
        care: 'Machine Wash Cold', // Default care instructions
        rating: 4.5, // Default rating
        reviews: 0 // Default reviews count
    };
    
    products.push(newProduct);
    saveProductsToStorage(); // Save to localStorage
    loadProducts();
    loadGallery();
    loadAdminProducts();
    
    // Reset form
    document.getElementById('productForm').reset();
    clearImagePreview();
    
    showMessage('productAddedSuccess', 'success');
}

function removeProduct(productId) {
    if (confirm('Are you sure you want to remove this product?')) {
        products = products.filter(p => p.id !== productId);
        saveProductsToStorage(); // Save to localStorage
        loadProducts();
        loadAdminProducts();
        showMessage('Product removed!', 'success');
    }
}

function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    ordersList.innerHTML = '';
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p>No orders yet</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-id">Order #${order.id}</div>
            <div>Customer: ${order.customerName}</div>
            <div>Total: $${order.total.toFixed(2)}</div>
            <div>Status: <span class="order-status status-${order.status}">${order.status}</span></div>
            <div>Date: ${new Date(order.date).toLocaleDateString()}</div>
        `;
        ordersList.appendChild(orderItem);
    });
}

// Checkout functions
function confirmOrder() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    const cardNumber = document.getElementById('cardNumber').value;
    
    if (!fullName || !email || !address) {
        showMessage('fillRequired', 'error');
        return;
    }
    
    const order = {
        id: orderIdCounter++,
        customerName: fullName,
        email,
        address,
        paymentMethod,
        cardNumber: cardNumber ? '****' + cardNumber.slice(-4) : 'N/A',
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        date: new Date()
    };
    
    orders.push(order);
    cart = [];
    updateCartUI();
    saveCartToStorage(); // Save to localStorage
    saveOrdersToStorage(); // Save orders to localStorage
    closeCheckout();
    
    document.getElementById('checkoutForm').reset();
    showMessage('orderPlaced', 'success');
}

// Utility functions
function showMessage(messageKey, type = 'info') {
    const message = messageTranslations[currentLanguage][messageKey] || messageKey;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(messageDiv)) {
                document.body.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Product: ${product.name}\nPrice: $${product.price}\nDescription: ${product.description}`);
    }
}

// Scroll animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            card.classList.add('fade-in');
        });
    }, 100);
});

// Gallery Functions
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    products.forEach(product => {
        const galleryItem = createGalleryItem(product);
        galleryGrid.appendChild(galleryItem);
    });
}

function createGalleryItem(product) {
    const item = document.createElement('div');
    item.className = 'gallery-item fade-in';
    item.dataset.category = product.category;
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    item.innerHTML = `
        <div class="gallery-item-image-container">
            <img src="${product.image}" alt="${product.name}" class="gallery-item-image">
            <div class="gallery-item-overlay">
                <button class="overlay-btn" onclick="openProductDetails(${product.id})">
                    <i class="fas fa-eye"></i> ${translations[currentLanguage].viewDetails}
                </button>
                <button class="overlay-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> ${translations[currentLanguage].shopNow}
                </button>
            </div>
        </div>
        <div class="gallery-item-info">
            <h3 class="gallery-item-name">${product.name}</h3>
            <div class="gallery-item-price">$${product.price}</div>
            <div class="gallery-item-category">${product.category.toUpperCase()}</div>
            ${discount > 0 ? `<div class="discount-badge">${discount}% OFF</div>` : ''}
        </div>
    `;
    
    return item;
}

function filterGallery(event) {
    const filter = event.target.dataset.filter;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
            item.classList.add('fade-in');
        } else {
            item.style.display = 'none';
            item.classList.remove('fade-in');
        }
    });
}

// Product Details Functions
let currentProduct = null;
let selectedSize = 'M';
let selectedColor = 'black';
let selectedQuantity = 1;

function openProductDetails(productId) {
    currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    // Update product details
    document.getElementById('productDetailsTitle').textContent = currentProduct.name;
    document.getElementById('productDetailsName').textContent = currentProduct.name;
    document.getElementById('productDetailsPrice').textContent = `$${currentProduct.price}`;
    document.getElementById('productOriginalPrice').textContent = `$${currentProduct.originalPrice}`;
    document.getElementById('productDetailsDescription').textContent = currentProduct.description;
    
    // Calculate discount
    const discount = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
    document.getElementById('productDiscount').textContent = `${discount}% OFF`;
    
    // Update specifications
    document.getElementById('productMaterial').textContent = currentProduct.material;
    document.getElementById('productSize').textContent = currentProduct.sizes.join(', ');
    document.getElementById('productColor').textContent = currentProduct.colors.join(', ');
    document.getElementById('productCare').textContent = currentProduct.care;
    
    // Update rating
    const stars = document.querySelectorAll('.stars i');
    stars.forEach((star, index) => {
        if (index < Math.floor(currentProduct.rating)) {
            star.style.color = '#ffc107';
        } else {
            star.style.color = 'rgba(255, 255, 255, 0.3)';
        }
    });
    document.querySelector('.rating-text').textContent = `(${currentProduct.rating}) ${currentProduct.reviews} reviews`;
    
    // Update main image
    document.getElementById('mainProductImage').src = currentProduct.image;
    
    // Update thumbnails
    updateThumbnails();
    
    // Update size options
    updateSizeOptions();
    
    // Update color options
    updateColorOptions();
    
    // Reset quantity
    selectedQuantity = 1;
    document.getElementById('quantityValue').textContent = selectedQuantity;
    
    // Show modal
    document.getElementById('productDetailsModal').classList.add('active');
}

function updateThumbnails() {
    const thumbnailContainer = document.getElementById('thumbnailImages');
    thumbnailContainer.innerHTML = '';
    
    currentProduct.images.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = `thumbnail-item ${index === 0 ? 'active' : ''}`;
        thumbnail.innerHTML = `<img src="${image}" alt="Thumbnail ${index + 1}">`;
        thumbnail.addEventListener('click', () => {
            // Update active thumbnail
            document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
            thumbnail.classList.add('active');
            
            // Update main image
            document.getElementById('mainProductImage').src = image;
        });
        thumbnailContainer.appendChild(thumbnail);
    });
}

function updateSizeOptions() {
    const sizeContainer = document.getElementById('sizeOptions');
    sizeContainer.innerHTML = '';
    
    currentProduct.sizes.forEach(size => {
        const sizeBtn = document.createElement('button');
        sizeBtn.className = `size-btn ${size === selectedSize ? 'active' : ''}`;
        sizeBtn.textContent = size;
        sizeBtn.dataset.size = size;
        sizeBtn.addEventListener('click', selectSize);
        sizeContainer.appendChild(sizeBtn);
    });
}

function updateColorOptions() {
    const colorContainer = document.getElementById('colorOptions');
    colorContainer.innerHTML = '';
    
    const colorMap = {
        'Black': '#000000',
        'White': '#ffffff',
        'Blue': '#007bff',
        'Gray': '#6c757d',
        'Navy': '#001f3f',
        'Red': '#dc3545',
        'Emerald': '#28a745',
        'Charcoal': '#343a40',
        'Dark Blue': '#0056b3',
        'Light Blue': '#17a2b8'
    };
    
    currentProduct.colors.forEach(color => {
        const colorBtn = document.createElement('button');
        colorBtn.className = `color-btn ${color.toLowerCase() === selectedColor ? 'active' : ''}`;
        colorBtn.style.background = colorMap[color] || '#000000';
        colorBtn.dataset.color = color.toLowerCase();
        colorBtn.addEventListener('click', selectColor);
        colorContainer.appendChild(colorBtn);
    });
}

function selectSize(event) {
    selectedSize = event.target.dataset.size;
    document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function selectColor(event) {
    selectedColor = event.target.dataset.color;
    document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function decreaseQuantity() {
    if (selectedQuantity > 1) {
        selectedQuantity--;
        document.getElementById('quantityValue').textContent = selectedQuantity;
    }
}

function increaseQuantity() {
    selectedQuantity++;
    document.getElementById('quantityValue').textContent = selectedQuantity;
}

function closeProductDetails() {
    document.getElementById('productDetailsModal').classList.remove('active');
    currentProduct = null;
}

function addToCartFromDetails() {
    if (currentProduct) {
        const productToAdd = {
            ...currentProduct,
            quantity: selectedQuantity,
            selectedSize,
            selectedColor
        };
        
        const existingItem = cart.find(item => 
            item.id === productToAdd.id && 
            item.selectedSize === selectedSize && 
            item.selectedColor === selectedColor
        );
        
        if (existingItem) {
            existingItem.quantity += selectedQuantity;
        } else {
            cart.push(productToAdd);
        }
        
        updateCartUI();
        showMessage('productAdded', 'success');
        closeProductDetails();
    }
}

function addToWishlist() {
    if (currentProduct) {
        showMessage('addToWishlist', 'success');
        // Here you would typically add to a wishlist array
    }
}

// Image Upload Functions
function toggleImageSource() {
    const urlOption = document.getElementById('imageUrl');
    const uploadOption = document.getElementById('imageUpload');
    const urlInput = document.getElementById('productImageUrl');
    const fileInput = document.getElementById('productImageFile');
    
    if (urlOption.checked) {
        urlInput.style.display = 'block';
        fileInput.style.display = 'none';
        clearImagePreview();
    } else {
        urlInput.style.display = 'none';
        fileInput.style.display = 'block';
        clearImagePreview();
    }
}

function handleFileUpload(event) {
    const files = Array.from(event.target.files);
    uploadedImages = [];
    
    files.forEach((file, index) => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                uploadedImages.push({
                    file: file,
                    url: e.target.result,
                    name: file.name
                });
                updateImagePreview();
            };
            reader.readAsDataURL(file);
        } else {
            showUploadStatus(messageTranslations[currentLanguage].imageUploadError, 'error');
        }
    });
}

function handleUrlInput(event) {
    const url = event.target.value.trim();
    if (url) {
        // Validate URL
        try {
            new URL(url);
            imageUrls = [url];
            updateImagePreview();
        } catch {
            showUploadStatus(messageTranslations[currentLanguage].imageUrlError, 'error');
        }
    } else {
        imageUrls = [];
        updateImagePreview();
    }
}

function updateImagePreview() {
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.innerHTML = '';
    
    // Show uploaded images
    uploadedImages.forEach((image, index) => {
        const previewDiv = document.createElement('div');
        previewDiv.className = 'preview-image';
        previewDiv.innerHTML = `
            <img src="${image.url}" alt="${image.name}">
            <button class="remove-btn" onclick="removeUploadedImage(${index})">&times;</button>
        `;
        previewContainer.appendChild(previewDiv);
    });
    
    // Show URL images
    imageUrls.forEach((url, index) => {
        const previewDiv = document.createElement('div');
        previewDiv.className = 'preview-image';
        previewDiv.innerHTML = `
            <img src="${url}" alt="URL Image">
            <button class="remove-btn" onclick="removeUrlImage(${index})">&times;</button>
        `;
        previewContainer.appendChild(previewDiv);
    });
    
    if (uploadedImages.length > 0 || imageUrls.length > 0) {
        showUploadStatus(`${uploadedImages.length + imageUrls.length} ${messageTranslations[currentLanguage].imageUploadSuccess}`, 'success');
    }
}

function removeUploadedImage(index) {
    uploadedImages.splice(index, 1);
    updateImagePreview();
}

function removeUrlImage(index) {
    imageUrls.splice(index, 1);
    updateImagePreview();
    if (imageUrls.length === 0) {
        document.getElementById('productImageUrl').value = '';
    }
}

function clearImagePreview() {
    uploadedImages = [];
    imageUrls = [];
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('productImageUrl').value = '';
    document.getElementById('productImageFile').value = '';
}

function showUploadStatus(message, type) {
    // Remove existing status
    const existingStatus = document.querySelector('.upload-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    const statusDiv = document.createElement('div');
    statusDiv.className = `upload-status ${type}`;
    statusDiv.textContent = message;
    
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.parentNode.insertBefore(statusDiv, previewContainer.nextSibling);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (statusDiv.parentNode) {
            statusDiv.remove();
        }
    }, 3000);
}

// Convert uploaded images to base64 for storage
function getImageData() {
    const images = [];
    
    // Add uploaded images
    uploadedImages.forEach(image => {
        images.push(image.url);
    });
    
    // Add URL images
    imageUrls.forEach(url => {
        images.push(url);
    });
    
    return images;
}

// Language Functions
function changeLanguage(event) {
    const selectedLanguage = event.target.value;
    setLanguage(selectedLanguage);
}

function setLanguage(language) {
    currentLanguage = language;
    
    // Update HTML direction for RTL languages
    if (language === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', language);
    }
    
    // Update all translatable elements
    updateTranslations();
    
    // Save language preference
    localStorage.setItem('dezel-language', language);
}

function updateTranslations() {
    const t = translations[currentLanguage];
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach((link, index) => {
        const keys = ['home', 'products', 'about', 'contact'];
        if (keys[index]) {
            link.textContent = t[keys[index]];
        }
    });
    
    // Hero section
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.innerHTML = t.premiumFashion;
    }
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = t.experienceFuture;
    }
    
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.textContent = t.shopNow;
    }
    
    // Features section
    const featuresTitle = document.querySelector('.features-title');
    if (featuresTitle) {
        featuresTitle.textContent = t.exclusiveCollection;
    }
    
    const featuresSubtitle = document.querySelector('.features-subtitle');
    if (featuresSubtitle) {
        featuresSubtitle.textContent = t.discoverLatest;
    }
    
    // Feature cards
    const featureCards = document.querySelectorAll('.feature-card h3');
    const featureKeys = ['fastShipping', 'securePayment', 'easyReturns'];
    featureCards.forEach((card, index) => {
        if (featureKeys[index]) {
            card.textContent = t[featureKeys[index]];
        }
    });
    
    const featureDescriptions = document.querySelectorAll('.feature-card p');
    const descriptionKeys = ['freeWorldwide', 'secureTransactions', 'returnPolicy'];
    featureDescriptions.forEach((desc, index) => {
        if (descriptionKeys[index]) {
            desc.textContent = t[descriptionKeys[index]];
        }
    });
    
    // Products section
    const productsTitle = document.querySelector('.products-title');
    if (productsTitle) {
        productsTitle.textContent = t.ourCollection;
    }
    
    // Cart modal
    const cartTitle = document.querySelector('.cart-title');
    if (cartTitle) {
        cartTitle.textContent = t.shoppingCart;
    }
    
    const totalLabel = document.querySelector('.cart-total-label');
    if (totalLabel) {
        totalLabel.textContent = t.total;
    }
    
    const clearCartBtn = document.getElementById('clearCart');
    if (clearCartBtn) {
        clearCartBtn.textContent = t.clearCart;
    }
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.textContent = t.checkout;
    }
    
    // Admin panel
    const adminTitle = document.querySelector('.admin-title');
    if (adminTitle) {
        adminTitle.textContent = t.adminPanel;
    }
    
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabKeys = ['manageProducts', 'orderManagement', 'paymentMethods'];
    tabButtons.forEach((btn, index) => {
        if (tabKeys[index]) {
            btn.textContent = t[tabKeys[index]];
        }
    });
    
    // Product form
    const productFormTitle = document.querySelector('#productsTab h4');
    if (productFormTitle) {
        productFormTitle.textContent = t.manageProducts;
    }
    
    const productNameInput = document.getElementById('productName');
    if (productNameInput) {
        productNameInput.placeholder = t.productName;
    }
    
    const productPriceInput = document.getElementById('productPrice');
    if (productPriceInput) {
        productPriceInput.placeholder = t.price;
    }
    
    const productDescriptionInput = document.getElementById('productDescription');
    if (productDescriptionInput) {
        productDescriptionInput.placeholder = t.description;
    }
    
    const addProductBtn = document.querySelector('#productForm button[type="submit"]');
    if (addProductBtn) {
        addProductBtn.textContent = t.addProduct;
    }
    
    // Gallery filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    const filterKeys = ['allProducts', 'tshirts', 'jeans', 'dresses', 'jackets'];
    filterButtons.forEach((btn, index) => {
        if (filterKeys[index]) {
            btn.textContent = t[filterKeys[index]];
        }
    });
    
    // Product details modal
    updateProductDetailsTranslations();
    
    // Checkout form
    updateCheckoutFormTranslations();
}

function updateProductDetailsTranslations() {
    const t = translations[currentLanguage];
    
    const viewDetailsBtn = document.getElementById('viewDetails');
    if (viewDetailsBtn) {
        viewDetailsBtn.textContent = t.viewDetails;
    }
    
    const addToWishlistBtn = document.getElementById('addToWishlist');
    if (addToWishlistBtn) {
        addToWishlistBtn.textContent = t.addToWishlist;
    }
    
    const specificationsTitle = document.querySelector('.specifications h4');
    if (specificationsTitle) {
        specificationsTitle.textContent = t.specifications;
    }
    
    const materialLabel = document.querySelector('.spec-item:nth-child(1) .spec-label');
    if (materialLabel) {
        materialLabel.textContent = t.material;
    }
    
    const sizeLabel = document.querySelector('.spec-item:nth-child(2) .spec-label');
    if (sizeLabel) {
        sizeLabel.textContent = t.size;
    }
    
    const colorLabel = document.querySelector('.spec-item:nth-child(3) .spec-label');
    if (colorLabel) {
        colorLabel.textContent = t.color;
    }
    
    const careLabel = document.querySelector('.spec-item:nth-child(4) .spec-label');
    if (careLabel) {
        careLabel.textContent = t.care;
    }
    
    const quantityLabel = document.querySelector('.quantity-label');
    if (quantityLabel) {
        quantityLabel.textContent = t.quantity;
    }
    
    const reviewsText = document.querySelector('.rating-text');
    if (reviewsText && currentProduct) {
        reviewsText.textContent = `(${currentProduct.rating}) ${currentProduct.reviews} ${t.reviews}`;
    }
}

function updateCheckoutFormTranslations() {
    const t = translations[currentLanguage];
    
    const fullNameInput = document.getElementById('fullName');
    if (fullNameInput) {
        fullNameInput.placeholder = t.fullName;
    }
    
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.placeholder = t.email;
    }
    
    const addressInput = document.getElementById('address');
    if (addressInput) {
        addressInput.placeholder = t.address;
    }
    
    const paymentMethodLabel = document.querySelector('label[for="paymentMethod"]');
    if (paymentMethodLabel) {
        paymentMethodLabel.textContent = t.paymentMethod;
    }
    
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.placeholder = t.cardNumber;
    }
    
    const cancelBtn = document.getElementById('cancelOrder');
    if (cancelBtn) {
        cancelBtn.textContent = t.cancel;
    }
    
    const placeOrderBtn = document.getElementById('placeOrder');
    if (placeOrderBtn) {
        placeOrderBtn.textContent = t.placeOrder;
    }
}

// Load saved language preference
function loadLanguagePreference() {
    const savedLanguage = localStorage.getItem('dezel-language');
    if (savedLanguage && translations[savedLanguage]) {
        setLanguage(savedLanguage);
        document.getElementById('languageSelect').value = savedLanguage;
    }
}

// Reviews Functions
function loadReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    if (!reviewsContainer) return;

    reviewsContainer.innerHTML = '';

    reviews.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card fade-in';
        reviewCard.innerHTML = `
            <div class="review-header">
                <div class="reviewer-name">${review.reviewerName}</div>
                <div class="review-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(review.rating)}
                    ${'<i class="far fa-star"></i>'.repeat(5 - review.rating)}
                </div>
            </div>
            <p class="review-text">${review.text}</p>
            <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
        `;
        reviewsContainer.appendChild(reviewCard);
    });
}

function openReviewModal() {
    document.getElementById('reviewModal').classList.add('active');
}

function closeReviewModal() {
    document.getElementById('reviewModal').classList.remove('active');
    document.getElementById('reviewForm').reset();
}

function submitReview(event) {
    event.preventDefault();
    
    const name = document.getElementById('reviewerName').value;
    const rating = document.querySelector('input[name="rating"]:checked')?.value;
    const text = document.getElementById('reviewText').value;
    const productId = document.getElementById('reviewProductId').value;

    if (!name || !rating || !text) {
        alert('Please fill in all required fields');
        return;
    }

    const newReview = {
        id: reviewIdCounter++,
        reviewerName: name,
        rating: parseInt(rating),
        text: text,
        productId: productId ? parseInt(productId) : null,
        date: new Date()
    };

    reviews.push(newReview);
    saveReviews();
    loadReviews();
    closeReviewModal();
    showMessage('Review submitted successfully!', 'success');
}

function saveReviews() {
    localStorage.setItem('horus-reviews', JSON.stringify(reviews));
}

function loadSavedReviews() {
    const savedReviews = localStorage.getItem('horus-reviews');
    if (savedReviews) {
        const parsedReviews = JSON.parse(savedReviews);
        parsedReviews.forEach(review => {
            review.date = new Date(review.date);
        });
        reviews = parsedReviews;
    }
}

// Save orders to localStorage
function saveOrdersToStorage() {
    localStorage.setItem('horus-orders', JSON.stringify(orders));
}

// Load orders from localStorage
function loadOrdersFromStorage() {
    const savedOrders = localStorage.getItem('horus-orders');
    if (savedOrders) {
        try {
            orders = JSON.parse(savedOrders);
            // Update orderIdCounter to be higher than the max order ID
            if (orders.length > 0) {
                orderIdCounter = Math.max(...orders.map(o => o.id)) + 1;
            }
        } catch (e) {
            console.error('Error loading orders:', e);
        }
    }
}

// Save products to localStorage
function saveProductsToStorage() {
    localStorage.setItem('horus-products', JSON.stringify(products));
}

// Load products from localStorage
function loadProductsFromStorage() {
    const savedProducts = localStorage.getItem('horus-products');
    if (savedProducts) {
        try {
            products = JSON.parse(savedProducts);
            loadProducts();
            loadGallery();
        } catch (e) {
            console.error('Error loading products:', e);
        }
    }
}

// Backend API Simulation
const mockBackend = {
    async getProducts() {
        return new Promise((resolve) => {
            setTimeout(() => resolve(products), 500);
        });
    },

    async addProduct(product) {
        return new Promise((resolve) => {
            setTimeout(() => {
                products.push(product);
                resolve(product);
            }, 500);
        });
    },

    async deleteProduct(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                products = products.filter(p => p.id !== id);
                resolve({ success: true });
            }, 500);
        });
    },

    async getOrders() {
        return new Promise((resolve) => {
            setTimeout(() => resolve(orders), 500);
        });
    },

    async createOrder(order) {
        return new Promise((resolve) => {
            setTimeout(() => {
                orders.push(order);
                resolve(order);
            }, 500);
        });
    },

    async getReviews() {
        return new Promise((resolve) => {
            setTimeout(() => resolve(reviews), 500);
        });
    },

    async addReview(review) {
        return new Promise((resolve) => {
            setTimeout(() => {
                reviews.push(review);
                resolve(review);
            }, 500);
        });
    }
};

// Load saved data on startup
loadSavedReviews();
