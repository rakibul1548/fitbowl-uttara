import { Product } from '@/types/database';

export type Language = 'en' | 'bn';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      menu: 'Menu',
      reviews: 'Reviews',
      contact: 'Contact',
      orderNow: 'Order Now',
      tagline: 'Uttara',
    },
    hero: {
      badge: 'FRESH & HEALTHY',
      titleLine1: 'Eat Healthy,',
      titleLine2: 'Live Better.',
      subtitle:
        'Fresh, nutritious and delicious food made for your everyday wellness. Discover a healthier way to enjoy your favorite meals.',
      exploreMenu: 'Explore Our Menu',
      orderNow: 'Order Now',
      benefit1Line1: 'Fresh',
      benefit1Line2: 'Ingredients',
      benefit2Line1: 'Balanced',
      benefit2Line2: 'Nutrition',
      benefit3Line1: 'Made with',
      benefit3Line2: 'Care',
      handwrittenLine1: 'Healthy',
      handwrittenLine2: 'Choices,',
      handwrittenLine3: 'Happier You!',
    },
    about: {
      badge: 'ABOUT FITBOWL',
      titleLine1: 'GOOD FOOD,',
      titleLine2: 'BETTER YOU.',
      description:
        'At FITBOWL, we believe healthy eating should be delicious, fresh, and convenient. We prepare wholesome food to make healthier choices a little easier every day.',
      cta: 'Discover FITBOWL',
    },
    benefits: {
      titleLine1: 'WHY CHOOSE',
      titleLine2: 'FITBOWL?',
      item1Title: 'Easy Ordering',
      item1Desc: 'Get your healthy food with just a few clicks.',
      item2Title: 'Fresh Ingredients',
      item2Desc: 'Only the best, always.',
      item3Title: 'Quality Preparation',
      item3Desc: 'Made with care.',
      item4Title: 'Convenient Delivery',
      item4Desc: 'Right to your doorstep.',
    },
    menu: {
      eyebrow: 'FRESH & HEALTHY',
      title: 'OUR DELICIOUS MENU',
      subtitle: 'Wholesome ingredients. Delicious choices. Better everyday habits.',
      viewFullMenu: 'View Full Menu',
      viewDetails: 'View Details',
      addToCart: 'Add to Cart',
      added: 'Added',
      soldOut: 'Sold Out',
    },
    cta: {
      title: 'GOOD FOOD. GOOD MOOD.',
      subtitle: 'Make healthy eating part of your everyday lifestyle.',
      button: 'ORDER YOUR FAVORITES',
    },
    reviewsAndSocial: {
      reviewsHeading: 'WHAT OUR CUSTOMERS SAY',
      submittedMsg: 'Thank you! Your review has been submitted for approval.',
      emptyMsg:
        'Freshly handcrafted daily in Uttara. Ordered from FITBOWL? Be the first to share your review!',
      brandSlide1Title: '100% Freshly Handcrafted Daily',
      brandSlide1Body:
        'Every bowl is prepared to order in Uttara using soaked chia seeds, Medjool dates, crisp fruits, and whole nuts.',
      brandSlide2Title: 'Zero Refined Sugar & Zero Fillers',
      brandSlide2Body:
        'Pure natural sweetness from dates and wildflower honey—crafted for clean energy, fitness, and daily wellness.',
      brandSlide3Title: 'Fast Doorstep Delivery in Uttara',
      brandSlide3Body:
        'Enjoy Cash on Delivery across Uttara Sectors 1–18 & DOHS. Have you ordered? Share your honest experience!',
      writeReview: '+ Write a Review',
      leaveReview: '+ Leave a Review',
      yourName: 'Your Name',
      uttaraSector: 'Uttara Sector',
      shareFeedback: 'Share your feedback...',
      cancel: 'Cancel',
      submit: 'Submit',
      instaHeading: 'FOLLOW US ON INSTAGRAM',
      followUs: 'Follow Us',
    },
    footer: {
      tagline: 'EAT CLEAN. STAY FIT.',
      quickLinks: 'Quick Links',
      ourMenu: 'Our Menu',
      contactUs: 'Contact Us',
      stayUpdated: 'Stay Updated',
      subscribeDesc: 'Subscribe for healthy recipes and special offers.',
      emailPlaceholder: 'Your email',
      subscribedMsg: 'Subscribed! Thank you.',
      copyright: 'FITBOWL – UTTARA. All rights reserved.',
      admin: 'Admin',
      bottomMotto: 'Eat Clean. Stay Fit. 💚',
    },
    cart: {
      title: 'Your Cart',
      itemSingle: 'item selected',
      itemPlural: 'items selected',
      emptyTitle: 'Your cart is empty',
      emptyDesc:
        'Fill your day with healthy energy! Explore our chef-crafted bowls and wholesome snacks.',
      emptyCta: 'Explore Wholesome Menu',
      subtotal: 'Subtotal',
      deliveryUttara: 'Delivery (Uttara)',
      calcCheckout: 'Calculated at checkout',
      estTotal: 'Estimated Total',
      proceedCheckout: 'Proceed to Checkout',
      viewFullCart: 'View Full Cart Page',
      continueShopping: 'Continue Shopping',
      pageTitle: 'Your Shopping Cart',
      pageSubtitle: 'Review your fresh selections before continuing to checkout.',
      emptyPageDesc:
        'Discover our signature Chia Seed Fruit Bowl, Dates Power Muesli Bowl, Fit Energy Ball, and Chickpea Protein Bowl.',
      itemsInOrder: 'Items in your order',
      clearAll: 'Clear All',
      each: 'each',
      addMore: 'Add more items from menu',
      orderSummary: 'Order Summary',
      deliverySector: 'Delivery Sector (Uttara, Dhaka)',
      itemsSubtotal: 'Items Subtotal',
      deliveryCharge: 'Delivery Charge',
      grandTotal: 'Grand Total',
      codNote: 'Cash on Delivery available across all Uttara Sectors',
    },
    menuPage: {
      badge: 'Eat Clean • Stay Fit',
      titleMain: 'OUR COMPLETE',
      titleAccent: 'MENU',
      subtitle:
        'Freshly prepared to order in Uttara. Packed with organic fiber, clean proteins, and zero refined sugars.',
      searchPlaceholder: 'Search ingredients or bowls...',
      catAll: 'All Wholesome Items',
      catBowls: 'Superfood Bowls',
      catSnacks: 'Protein Snacks',
      catSalads: 'Protein Bowls',
      noMatchTitle: 'No matching items found',
      noMatchDesc: 'Try searching for "chia", "dates", "energy", or "chickpea".',
      resetFilters: 'Reset Filters',
    },
    productDetail: {
      backToMenu: 'Back to Menu',
      notFoundTitle: 'Item Not Found',
      notFoundDesc:
        'The wholesome bowl or snack you are looking for is either unavailable or has moved.',
      backFullMenu: 'Back to Full Menu',
      freshDaily: 'Fresh Daily',
      deliveryNoticePrefix: 'Delivering fast to all sectors in',
      deliveryNoticeLocation: 'Uttara, Dhaka',
      deliveryNoticeSuffix: '. Prepared fresh upon order placement.',
      nutritionTag: 'Wholesome Nutrition',
      currencyLabel: 'BDT (Bangladeshi Taka)',
      ingredientsLabel: 'Ingredients:',
      selectSize: 'Select Size / Variant:',
      optionalAddon: 'Optional Add-on:',
      quantity: 'Quantity',
      totalPrice: 'Total Price',
      addToCart: 'Add to Cart',
      addedToCart: 'Added to Cart!',
      orderNow: 'Order Now',
      trust1Title: '100% Wholesome',
      trust1Sub: 'No preservatives',
      trust2Title: 'Uttara Delivery',
      trust2Sub: '30-45 mins',
      trust3Title: 'Cash on Delivery',
      trust3Sub: 'Pay at doorstep',
      relatedTitle: 'More Wholesome Favorites',
      relatedSub: 'Complete your order with another fresh bowl or snack',
    },
    checkout: {
      backToCart: 'Back to Cart',
      title: 'Checkout & Delivery',
      subtitle: 'Fresh doorstep delivery across Uttara, Dhaka with Cash on Delivery.',
      emptyTitle: 'Your cart is empty',
      emptyDesc:
        'Add our wholesome bowls or snacks to your cart before proceeding to checkout.',
      browseMenu: 'Browse Menu',
      step1: '1. Contact Information',
      fullName: 'Full Name *',
      fullNamePlaceholder: 'e.g. Tanvir Ahmed',
      phone: 'Mobile Phone Number *',
      phonePlaceholder: 'e.g. 01712345678',
      step2: '2. Delivery Address in Uttara',
      selectSector: 'Select Uttara Sector / Area *',
      deliveryFeeLabel: 'Delivery Fee:',
      streetAddress: 'Detailed Street Address *',
      streetPlaceholder: 'e.g. House 14, Road 7, Sector 3, Uttara (Apt 4B)',
      notes: 'Special Delivery Instructions (Optional)',
      notesPlaceholder: 'e.g. Leave with building security, or call upon arrival',
      step3: '3. Payment Method',
      codTitle: 'Cash on Delivery (COD)',
      codSub: 'Pay cash or bKash/Nagad when your bowl arrives',
      codBadge: 'Standard',
      orderSummary: 'Order Summary',
      itemLabel: 'item',
      itemsLabel: 'items',
      itemsSubtotal: 'Items Subtotal',
      deliveryLabel: 'Delivery',
      totalAmount: 'Total Amount',
      confirming: 'Confirming Order...',
      confirmOrder: 'Confirm Order',
      smsNote:
        'By clicking Confirm Order, you agree to receive order notifications via SMS / phone call.',
    },
    orderSuccess: {
      badge: 'Order Successfully Placed',
      title: 'Thank you for choosing FITBOWL!',
      subtitlePrefix: 'Your order',
      subtitleSuffix:
        'has been received by our Uttara kitchen. We are preparing it fresh with wholesome ingredients.',
      orderRef: 'Order Reference',
      statusLabel: 'Status:',
      paymentLabel: 'Payment: Cash on Delivery',
      recipient: 'Recipient',
      deliveryArea: 'Delivery Area',
      estDeliveryStrong: 'Estimated Delivery: 30 – 40 minutes',
      estDeliveryRest:
        'across Uttara. Our rider will contact your mobile number when arriving.',
      purchasedItems: 'Purchased Items',
      itemsSubtotal: 'Items Subtotal',
      deliveryCharge: 'Delivery Charge',
      totalDue: 'Total Amount Due (COD)',
      trackWhatsapp: 'Track on WhatsApp',
      printReceipt: 'Print Receipt',
      returnHome: 'Return to Homepage',
      orderMore: 'Order More Wholesome Food',
    },
    aboutPage: {
      badge: 'Our Philosophy',
      titleLine1: 'EAT CLEAN.',
      titleLine2: 'LIVE BETTER.',
      intro:
        'FITBOWL was founded in Uttara with a simple mission: to prove that healthy, wholesome eating doesn’t have to be bland, difficult, or boring.',
      freshBadge: '100% Fresh',
      freshSub: 'Made fresh to order daily for residents of Uttara.',
      storyTitle: 'Good Food for Everyday Wellness',
      storyP1:
        'In our modern, fast-paced lives, eating well is often sacrificed for convenience. We are changing that. At FITBOWL, we craft premium, ready-to-enjoy breakfast bowls, natural protein snacks, and crisp protein bowls using ingredients you can see and trust.',
      storyP2:
        'We never use artificial sweeteners, preservatives, or synthetic additives. From our slowly soaked chia seeds to our hand-rolled almond-date energy balls, each recipe is balanced for energy, digestion, and pure taste.',
      bullet1: 'Real fruit, natural Medjool dates, and whole rolled oats',
      bullet2: 'Hygienic prep area with sanitized handling',
      bullet3: 'Fast doorstep delivery across all sectors of Uttara',
      cta: 'Explore Our Menu',
      pillar1Title: 'Natural Integrity',
      pillar1Desc:
        'We celebrate pure, unadulterated ingredients. Every nut, seed, and fruit is chosen for peak nutritional value.',
      pillar2Title: 'Hygienic Standards',
      pillar2Desc:
        'Prepared in a clinical-grade sanitary environment with eco-friendly, food-grade packaging.',
      pillar3Title: 'Community Focused',
      pillar3Desc:
        'Rooted in Uttara, Dhaka. Committed to fueling our neighbors, runners, gym-goers, and busy professionals.',
    },
    contactPage: {
      titleMain: 'GET IN',
      titleAccent: 'TOUCH',
      subtitle:
        'Have a question about our ingredients, bulk orders, or subscription delivery in Uttara? We would love to hear from you.',
      locationLabel: 'Our Location',
      locationValue: 'Sector 11, Uttara, Dhaka 1230, Bangladesh',
      hotlineLabel: 'Order Hotline',
      emailLabel: 'Email Us',
      hoursLabel: 'Kitchen Operating Hours',
      hoursValue: '8:00 AM – 10:00 PM (7 Days a Week)',
      whatsappCta: 'Chat on WhatsApp',
      coverageTitle: 'Delivery Coverage in Uttara',
      coverageDesc:
        'We deliver fresh to Uttara Sectors 1 through 18, Uttara DOHS, and Jasimuddin Road. Orders are packaged in insulated, eco-conscious boxes to preserve freshness.',
      formTitle: 'Send Us a Message',
      formSubtitle: 'Fill in your details below and our team will get back to you shortly.',
      successTitle: 'Message Received!',
      successDesc:
        'Thank you for reaching out to FITBOWL. One of our wellness coordinators will reply within 30 minutes.',
      sendAnother: 'Send Another Note',
      yourName: 'Your Full Name *',
      namePlaceholder: 'e.g. Farhan Chowdhury',
      phone: 'Mobile Phone Number *',
      phonePlaceholder: 'e.g. 017XXXXXXXX',
      sector: 'Your Sector / Area in Uttara',
      sectorPlaceholder: 'e.g. Sector 11, Road 12',
      message: 'How Can We Help You?',
      messagePlaceholder: 'Ask about ingredients, delivery times, or custom bulk orders...',
      sendButton: 'Send Inquiry',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      about: 'আমাদের সম্পর্কে',
      menu: 'মেনু',
      reviews: 'রিভিউ',
      contact: 'যোগাযোগ',
      orderNow: 'অর্ডার করুন',
      tagline: 'উত্তরা',
    },
    hero: {
      badge: 'তাজা ও স্বাস্থ্যকর',
      titleLine1: 'সুস্থ খান,',
      titleLine2: 'ভালো থাকুন।',
      subtitle:
        'আপনার প্রতিদিনের সুস্থতার জন্য তাজা, পুষ্টিকর এবং সুস্বাদু খাবার। পছন্দের খাবার উপভোগ করার একটি স্বাস্থ্যকর উপায় বেছে নিন।',
      exploreMenu: 'মেনু দেখুন',
      orderNow: 'অর্ডার করুন',
      benefit1Line1: 'তাজা',
      benefit1Line2: 'উপকরণ',
      benefit2Line1: 'সুষম',
      benefit2Line2: 'পুষ্টিগুণ',
      benefit3Line1: 'যত্নসহকারে',
      benefit3Line2: 'প্রস্তুত',
      handwrittenLine1: 'স্বাস্থ্যকর',
      handwrittenLine2: 'পছন্দ,',
      handwrittenLine3: 'সুখী আপনি!',
    },
    about: {
      badge: 'ফিটবাউল সম্পর্কে',
      titleLine1: 'ভালো খাবার,',
      titleLine2: 'সুস্থ আপনি.',
      description:
        'ফিটবাউলে আমরা বিশ্বাস করি স্বাস্থ্যকর খাবার হওয়া উচিত সুস্বাদু, তাজা এবং সহজলভ্য। প্রতিদিন আপনার জন্য সঠিক ও পুষ্টিকর খাবারের পছন্দ সহজ করতেই আমরা তৈরি করি নির্ভেজাল ও স্বাস্থ্যসম্মত খাবার।',
      cta: 'ফিটবাউল জানুন',
    },
    benefits: {
      titleLine1: 'কেন ফিটবাউল',
      titleLine2: 'বেছে নেবেন?',
      item1Title: 'সহজ অর্ডারিং',
      item1Desc: 'মাত্র কয়েকটি ক্লিকেই অর্ডার করুন পছন্দের স্বাস্থ্যকর খাবার।',
      item2Title: 'তাজা উপকরণ',
      item2Desc: 'সবসময় সেরা ও খাঁটি উপাদান।',
      item3Title: 'মানসম্মত প্রস্তুতি',
      item3Desc: 'সম্পূর্ণ যত্ন ও পরিচ্ছন্নতায় তৈরি।',
      item4Title: 'দ্রুত ডেলিভারি',
      item4Desc: 'সরাসরি পৌঁছে যাবে আপনার দোরগোড়ায়।',
    },
    menu: {
      eyebrow: 'তাজা ও স্বাস্থ্যকর',
      title: 'আমাদের সুস্বাদু মেনু',
      subtitle: 'খাঁটি উপাদান। সুস্বাদু পছন্দ। প্রতিদিনের সুন্দর অভ্যাস।',
      viewFullMenu: 'সম্পূর্ণ মেনু দেখুন',
      viewDetails: 'বিস্তারিত দেখুন',
      addToCart: 'কার্টে যোগ করুন',
      added: 'যোগ হয়েছে',
      soldOut: 'স্টক শেষ',
    },
    cta: {
      title: 'ভালো খাবার. ভালো মন.',
      subtitle: 'স্বাস্থ্যকর খাবারকে আপনার প্রতিদিনের জীবনযাত্রার অংশ করে তুলুন।',
      button: 'পছন্দের খাবার অর্ডার করুন',
    },
    reviewsAndSocial: {
      reviewsHeading: 'গ্রাহকদের মতামত',
      submittedMsg: 'ধন্যবাদ! আপনার রিভিউটি যাচাইয়ের জন্য জমা দেওয়া হয়েছে।',
      emptyMsg:
        'উত্তরায় প্রতিদিন তাজা তৈরি হচ্ছে ফিটবাউলের প্রতিটি বাউল। অর্ডার করে থাকলে আপনার অভিজ্ঞতা শেয়ার করুন!',
      brandSlide1Title: 'প্রতিদিন ১০০% তাজা ও হাতে তৈরি',
      brandSlide1Body:
        'উত্তরায় অর্ডার অনুযায়ী ভেজানো চিয়া সিড, খাঁটি খেজুর, তাজা ফল ও বাদাম দিয়ে তৈরি প্রতিটি বাউল।',
      brandSlide2Title: 'চিনি ও প্রিজারভেটিভ সম্পূর্ণ মুক্ত',
      brandSlide2Body:
        'খেজুর ও প্রাকৃতিক মধুর খাঁটি মিষ্টি—প্রতিদিনের এনার্জি, ফিটনেস ও সুস্থ জীবনের জন্য আদর্শ।',
      brandSlide3Title: 'উত্তরায় দ্রুত হোম ডেলিভারি',
      brandSlide3Body:
        'উত্তরা সেক্টর ১–১৮ ও ডিওএইচএস-এ ক্যাশ অন ডেলিভারি। অর্ডার করে থাকলে আপনার মতামত জানান!',
      writeReview: '+ রিভিউ লিখুন',
      leaveReview: '+ রিভিউ দিন',
      yourName: 'আপনার নাম',
      uttaraSector: 'উত্তরার সেক্টর',
      shareFeedback: 'আপনার মতামত লিখুন...',
      cancel: 'বাতিল',
      submit: 'জমা দিন',
      instaHeading: 'ইনস্টাগ্রামে অনুসরণ করুন',
      followUs: 'ফলো করুন',
    },
    footer: {
      tagline: 'পরিচ্ছন্ন খান. সুস্থ থাকুন.',
      quickLinks: 'দ্রুত লিংক',
      ourMenu: 'আমাদের মেনু',
      contactUs: 'যোগাযোগ',
      stayUpdated: 'আপডেট থাকুন',
      subscribeDesc: 'স্বাস্থ্যকর রেসিপি ও বিশেষ অফারের জন্য সাবস্ক্রাইব করুন।',
      emailPlaceholder: 'আপনার ইমেইল',
      subscribedMsg: 'সাবস্ক্রাইব সম্পন্ন! ধন্যবাদ।',
      copyright: 'FITBOWL – UTTARA. সর্বস্বত্ব সংরক্ষিত।',
      admin: 'অ্যাডমিন',
      bottomMotto: 'পরিচ্ছন্ন খান. সুস্থ থাকুন. 💚',
    },
    cart: {
      title: 'আপনার কার্ট',
      itemSingle: 'টি আইটেম নির্বাচিত',
      itemPlural: 'টি আইটেম নির্বাচিত',
      emptyTitle: 'আপনার কার্ট বর্তমানে খালি',
      emptyDesc:
        'স্বাস্থ্যকর এনার্জি দিয়ে দিন শুরু করুন! আমাদের তাজা বাউল ও স্ন্যাকসগুলো দেখুন।',
      emptyCta: 'মেনু দেখুন',
      subtotal: 'সাবটোটাল',
      deliveryUttara: 'ডেলিভারি (উত্তরা)',
      calcCheckout: 'চেকআউটে যুক্ত হবে',
      estTotal: 'আনুমানিক মোট',
      proceedCheckout: 'চেকআউট করুন',
      viewFullCart: 'পূর্ণ কার্ট পেজ দেখুন',
      continueShopping: 'আরও দেখুন',
      pageTitle: 'আপনার শপিং কার্ট',
      pageSubtitle: 'চেকআউটে যাওয়ার আগে আপনার পছন্দের খাবারগুলো দেখে নিন।',
      emptyPageDesc:
        'আমাদের চিয়া সিড ফ্রুট বাউল, ডেটস পাওয়ার মুসলি বাউল, ফিট এনার্জি বল এবং চিকপি প্রোটিন বাউল অর্ডার করুন।',
      itemsInOrder: 'অর্ডারে থাকা আইটেম',
      clearAll: 'সব মুছুন',
      each: 'প্রতিটি',
      addMore: 'মেনু থেকে আরও যোগ করুন',
      orderSummary: 'অর্ডার সারাংশ',
      deliverySector: 'ডেলিভারি সেক্টর (উত্তরা, ঢাকা)',
      itemsSubtotal: 'আইটেম সাবটোটাল',
      deliveryCharge: 'ডেলিভারি চার্জ',
      grandTotal: 'সর্বমোট',
      codNote: 'উত্তরার সব সেক্টরে ক্যাশ অন ডেলিভারি সুবিধা রয়েছে',
    },
    menuPage: {
      badge: 'পরিচ্ছন্ন খান • সুস্থ থাকুন',
      titleMain: 'আমাদের সম্পূর্ণ',
      titleAccent: 'মেনু',
      subtitle:
        'উত্তরায় অর্ডার অনুযায়ী তাজা তৈরি। প্রাকৃতিক ফাইবার, বিশুদ্ধ প্রোটিন এবং চিনিমুক্ত স্বাস্থ্যকর খাবার।',
      searchPlaceholder: 'উপকরণ বা খাবারের নাম খুঁজুন...',
      catAll: 'সব স্বাস্থ্যকর খাবার',
      catBowls: 'সুপারফুড বাউল',
      catSnacks: 'প্রোটিন স্ন্যাকস',
      catSalads: 'প্রোটিন বাউল',
      noMatchTitle: 'কোনো খাবার পাওয়া যায়নি',
      noMatchDesc: '"চিয়া", "খেজুর", "এনার্জি", অথবা "চিকপি" লিখে খুঁজে দেখুন।',
      resetFilters: 'ফিল্টার রিসেট করুন',
    },
    productDetail: {
      backToMenu: 'মেনুতে ফিরে যান',
      notFoundTitle: 'আইটেমটি পাওয়া যায়নি',
      notFoundDesc: 'আপনি যে খাবারটি খুঁজছেন তা বর্তমানে পাওয়া যাচ্ছে না।',
      backFullMenu: 'সম্পূর্ণ মেনুতে যান',
      freshDaily: 'প্রতিদিন তাজা',
      deliveryNoticePrefix: 'দ্রুত ডেলিভারি দেওয়া হচ্ছে',
      deliveryNoticeLocation: 'উত্তরা, ঢাকার সব সেক্টরে',
      deliveryNoticeSuffix: '। অর্ডার পাওয়ার পরপরই তাজা তৈরি করা হয়।',
      nutritionTag: 'বিশুদ্ধ পুষ্টিগুণ',
      currencyLabel: 'টাকা (BDT)',
      ingredientsLabel: 'উপকরণসমূহ:',
      selectSize: 'সাইজ / ভ্যারিয়েন্ট নির্বাচন করুন:',
      optionalAddon: 'অপশনাল অ্যাড-অন:',
      quantity: 'পরিমাণ',
      totalPrice: 'মোট মূল্য',
      addToCart: 'কার্টে যোগ করুন',
      addedToCart: 'কার্টে যোগ হয়েছে!',
      orderNow: 'এখনই অর্ডার করুন',
      trust1Title: '১০০% খাঁটি',
      trust1Sub: 'প্রিজারভেটিভ মুক্ত',
      trust2Title: 'উত্তরা ডেলিভারি',
      trust2Sub: '৩০-৪৫ মিনিটে',
      trust3Title: 'ক্যাশ অন ডেলিভারি',
      trust3Sub: 'হাতে পেয়ে পেমেন্ট',
      relatedTitle: 'আরও স্বাস্থ্যকর পছন্দ',
      relatedSub: 'আপনার অর্ডারের সাথে আরও একটি তাজা বাউল বা স্ন্যাকস যোগ করুন',
    },
    checkout: {
      backToCart: 'কার্টে ফিরে যান',
      title: 'চেকআউট ও ডেলিভারি',
      subtitle: 'উত্তরা, ঢাকায় ক্যাশ অন ডেলিভারিসহ দ্রুত হোম ডেলিভারি।',
      emptyTitle: 'আপনার কার্ট খালি',
      emptyDesc: 'চেকআউট করার আগে অনুগ্রহ করে মেনু থেকে খাবার কার্টে যোগ করুন।',
      browseMenu: 'মেনু দেখুন',
      step1: '১. যোগাযোগের তথ্য',
      fullName: 'আপনার পুরো নাম *',
      fullNamePlaceholder: 'যেমন: তানভীর আহমেদ',
      phone: 'মোবাইল নম্বর *',
      phonePlaceholder: 'যেমন: 01712345678',
      step2: '২. উত্তরায় ডেলিভারি ঠিকানা',
      selectSector: 'উত্তরার সেক্টর / এলাকা নির্বাচন করুন *',
      deliveryFeeLabel: 'ডেলিভারি ফি:',
      streetAddress: 'বিস্তারিত বাসার ঠিকানা *',
      streetPlaceholder: 'যেমন: বাসা ১৪, রোড ৭, সেক্টর ৩, উত্তরা (ফ্ল্যাট ৪বি)',
      notes: 'বিশেষ কোনো নির্দেশনা (ঐচ্ছিক)',
      notesPlaceholder: 'যেমন: গেটে সিকিউরিটির কাছে দেবেন বা পৌঁছে কল করবেন',
      step3: '৩. পেমেন্ট পদ্ধতি',
      codTitle: 'ক্যাশ অন ডেলিভারি (COD)',
      codSub: 'খাবার হাতে পেয়ে নগদ বা বিকাশ/নগদে পেমেন্ট করুন',
      codBadge: 'স্ট্যান্ডার্ড',
      orderSummary: 'অর্ডার সারাংশ',
      itemLabel: 'টি আইটেম',
      itemsLabel: 'টি আইটেম',
      itemsSubtotal: 'আইটেম সাবটোটাল',
      deliveryLabel: 'ডেলিভারি',
      totalAmount: 'সর্বমোট বিল',
      confirming: 'অর্ডার কনফার্ম হচ্ছে...',
      confirmOrder: 'অর্ডার কনফার্ম করুন',
      smsNote:
        'অর্ডার কনফার্ম বাটনে ক্লিক করলে আপনি এসএমএস বা ফোন কলের মাধ্যমে অর্ডার আপডেট পেতে সম্মত হচ্ছেন।',
    },
    orderSuccess: {
      badge: 'অর্ডার সফলভাবে সম্পন্ন হয়েছে',
      title: 'ফিটবাউল বেছে নেওয়ার জন্য ধন্যবাদ!',
      subtitlePrefix: 'আপনার অর্ডার',
      subtitleSuffix:
        'আমাদের উত্তরা কিচেনে পৌঁছেছে। খাঁটি উপাদানে আমরা খাবারটি তাজা প্রস্তুত করছি।',
      orderRef: 'অর্ডার নম্বর',
      statusLabel: 'স্ট্যাটাস:',
      paymentLabel: 'পেমেন্ট: ক্যাশ অন ডেলিভারি',
      recipient: 'গ্রাহকের তথ্য',
      deliveryArea: 'ডেলিভারি এলাকা',
      estDeliveryStrong: 'আনুমানিক ডেলিভারি সময়: ৩০ – ৪০ মিনিট',
      estDeliveryRest:
        'উত্তরার ভেতরে। আমাদের রাইডার পৌঁছে আপনার নম্বরে কল করবেন।',
      purchasedItems: 'অর্ডারকৃত খাবার',
      itemsSubtotal: 'আইটেম সাবটোটাল',
      deliveryCharge: 'ডেলিভারি চার্জ',
      totalDue: 'মোট পরিশোধযোগ্য (COD)',
      trackWhatsapp: 'হোয়াটসঅ্যাপে ট্র্যাক করুন',
      printReceipt: 'রিসিপ্ট প্রিন্ট করুন',
      returnHome: 'হোমপেজে ফিরে যান',
      orderMore: 'আরও খাবার অর্ডার করুন',
    },
    aboutPage: {
      badge: 'আমাদের দর্শন',
      titleLine1: 'পরিচ্ছন্ন খান.',
      titleLine2: 'ভালো থাকুন.',
      intro:
        'উত্তরায় ফিটবাউলের যাত্রা শুরু হয়েছিল একটি সহজ লক্ষ্য নিয়ে: স্বাস্থ্যকর খাবার কখনোই একঘেয়ে বা কঠিন হওয়া উচিত নয়।',
      freshBadge: '১০০% তাজা',
      freshSub: 'উত্তরার বাসিন্দাদের জন্য প্রতিদিন অর্ডার অনুযায়ী তাজা তৈরি।',
      storyTitle: 'প্রতিদিনের সুস্থতার জন্য খাঁটি খাবার',
      storyP1:
        'আমাদের ব্যস্ত জীবনে সুবিধার জন্য প্রায়ই আমরা সঠিক খাবার থেকে বঞ্চিত হই। ফিটবাউলে আমরা তৈরি করি প্রিমিয়াম ব্রেকফাস্ট বাউল, ন্যাচারাল এনার্জি বল এবং প্রোটিন বাউল — এমন সব উপাদান দিয়ে যা আপনি চোখে দেখে বিশ্বাস করতে পারবেন।',
      storyP2:
        'আমরা কখনোই কৃত্রিম চিনি, প্রিজারভেটিভ বা রাসায়নিক ব্যবহার করি না। ভেজানো চিয়া সিড থেকে শুরু করে হাতে তৈরি খেজুর-বাদামের এনার্জি বল—প্রতিটি রেসিপি শক্তি, হজম ও স্বাদের ভারসাম্য রেখে তৈরি।',
      bullet1: 'তাজা ফল, খাঁটি খেজুর ও রোল্ড ওটস',
      bullet2: 'সম্পূর্ণ স্বাস্থ্যসম্মত ও জীবাণুমুক্ত পরিবেশে প্রস্তুতি',
      bullet3: 'উত্তরার সব সেক্টরে দ্রুত হোম ডেলিভারি',
      cta: 'আমাদের মেনু দেখুন',
      pillar1Title: 'প্রাকৃতিক বিশুদ্ধতা',
      pillar1Desc:
        'আমরা কৃত্রিমতামুক্ত খাঁটি উপাদান ব্যবহার করি। প্রতিটি বাদাম, বীজ ও ফল সর্বোচ্চ পুষ্টিগুণ দেখে বাছাই করা হয়।',
      pillar2Title: 'পরিচ্ছন্নতার মানদণ্ড',
      pillar2Desc:
        'সর্বোচ্চ স্বাস্থ্যবিধি মেনে নিরাপদ ফুড-গ্রেড প্যাকেজিংয়ে খাবার পরিবেশন করা হয়।',
      pillar3Title: 'কমিউনিটি-কেন্দ্রিক',
      pillar3Desc:
        'উত্তরা, ঢাকায় আমাদের প্রতিবেশী, শিক্ষার্থী, ফিটনেসপ্রেমী ও কর্মজীবীদের সুস্থ রাখতে আমরা প্রতিশ্রুতিবদ্ধ।',
    },
    contactPage: {
      titleMain: 'আমাদের সাথে',
      titleAccent: 'যোগাযোগ করুন',
      subtitle:
        'উপকরণ, বাল্ক অর্ডার বা উত্তরায় ডেলিভারি সম্পর্কে কোনো প্রশ্ন আছে? নির্দ্বিধায় আমাদের জানান।',
      locationLabel: 'আমাদের ঠিকানা',
      locationValue: 'সেক্টর ১১, উত্তরা, ঢাকা ১২৩০, বাংলাদেশ',
      hotlineLabel: 'অর্ডার হটলাইন',
      emailLabel: 'ইমেইল করুন',
      hoursLabel: 'খোলা থাকার সময়',
      hoursValue: 'সকাল ৮:০০ – রাত ১০:০০ (সপ্তাহে ৭ দিন)',
      whatsappCta: 'হোয়াটসঅ্যাপে চ্যাট করুন',
      coverageTitle: 'উত্তরায় ডেলিভারি কভারেজ',
      coverageDesc:
        'আমরা উত্তরা সেক্টর ১ থেকে ১৮, উত্তরা ডিওএইচএস এবং জসিমউদ্দিন রোডে তাজা খাবার পৌঁছে দিই।',
      formTitle: 'সরাসরি বার্তা পাঠান',
      formSubtitle: 'নিচের তথ্যগুলো পূরণ করুন, আমাদের টিম দ্রুত আপনার সাথে যোগাযোগ করবে।',
      successTitle: 'বার্তা পাঠানো হয়েছে!',
      successDesc:
        'ফিটবাউলে যোগাযোগ করার জন্য ধন্যবাদ। আমাদের টিম ৩০ মিনিটের মধ্যেই উত্তর দেবে।',
      sendAnother: 'আরেকটি বার্তা পাঠান',
      yourName: 'আপনার নাম *',
      namePlaceholder: 'যেমন: ফারহান চৌধুরী',
      phone: 'মোবাইল নম্বর *',
      phonePlaceholder: 'যেমন: 017XXXXXXXX',
      sector: 'উত্তরার সেক্টর / এলাকা',
      sectorPlaceholder: 'যেমন: সেক্টর ১১, রোড ১২',
      message: 'আমরা কীভাবে সাহায্য করতে পারি?',
      messagePlaceholder: 'উপকরণ, ডেলিভারি সময় বা অর্ডার সম্পর্কে লিখুন...',
      sendButton: 'বার্তা পাঠান',
    },
  },
};

const PRODUCT_BN_MAP: Record<
  string,
  { name: string; short_description: string; full_description: string }
> = {
  'prod-001': {
    name: 'চিয়া সিড ফ্রুট বাউল',
    short_description: 'ভেজানো চিয়া সিড, দুধ, খেজুর, বাদাম, আপেল, কলা ও ডালিম।',
    full_description:
      'ঠান্ডা খাঁটি দুধে ভেজানো অর্গানিক চিয়া সিডের সাথে মিষ্টি খেজুর, ভাজা বাদাম, তাজা আপেলের স্লাইস, পাকা কলা এবং টাটকা ডালিম দানায় সাজানো অ্যান্টিঅক্সিডেন্টসমৃদ্ধ অত্যন্ত পুষ্টিকর ও ক্রিমি সিগনেচার বাউল।',
  },
  'prod-002': {
    name: 'ডেটস পাওয়ার মুসলি বাউল',
    short_description: 'রোল্ড ওটস, দুধ, খেজুর, বাদাম, আপেল, কলা ও ড্রাই ফ্রুটস।',
    full_description:
      'প্রতি চামচে দীর্ঘস্থায়ী শক্তি। তাজা দুধে ভেজানো পুষ্টিকর রোল্ড ওটস, প্রিমিয়াম খেজুর, কাঠবাদাম-আখরোট, কচকচে আপেল, কলা এবং রোদে শুকানো ড্রাই ফ্রুটসের চমৎকার সমন্বয়ে তৈরি আদর্শ সকালের নাশতা।',
  },
  'prod-003': {
    name: 'ফিট এনার্জি বল',
    short_description: 'কাঠবাদাম, চিনাবাদাম, আখরোট, খেজুর, মধু, তিসি, চিয়া সিড ও ওটস।',
    full_description:
      'হাতে তৈরি চিনিমুক্ত প্রোটিন এনার্জি বল। খাঁটি কাঠবাদাম, চিনাবাদাম, আখরোট, খেজুর, প্রাকৃতিক মধু, তিসি বীজ, চিয়া সিড এবং রোল্ড ওটস দিয়ে তৈরি (প্রতি বক্সে ৪ পিস)। ওয়ার্কআউট বা বিকেলের নাস্তায় ১০০% প্রাকৃতিক জ্বালানি।',
  },
  'prod-004': {
    name: 'চিকপি প্রোটিন বাউল',
    short_description:
      'সেদ্ধ ছোলা, শসা, টমেটো, পেঁয়াজ, কাঁচা মরিচ, ডিম, ধনেপাতা, টক দই, চাটনি ও চাট মসলা।',
    full_description:
      'মিনি এবং নরমাল—দুই সাইজেই পাওয়া যাচ্ছে প্রোটিনসমৃদ্ধ সুস্বাদু চিকপি প্রোটিন বাউল। সেদ্ধ কাবলি ছোলার সাথে তাজা শসা, টমেটো, পেঁয়াজ, কাঁচা মরিচ, সেদ্ধ ডিম, ধনেপাতা, টক দই, স্পেশাল চাটনি ও চাট মসলার দারুণ সমন্বয়।',
  },
};

const INGREDIENT_BN_MAP: Record<string, string> = {
  'Soaked Chia Seeds': 'ভেজানো চিয়া সিড',
  Milk: 'দুধ',
  Dates: 'খেজুর',
  Nuts: 'বাদাম',
  Apple: 'আপেল',
  Banana: 'কলা',
  Pomegranate: 'ডালিম',
  'Rolled Oats': 'রোল্ড ওটস',
  'Dried Fruits': 'ড্রাই ফ্রুটস',
  Almonds: 'কাঠবাদাম',
  Peanuts: 'চিনাবাদাম',
  Walnuts: 'আখরোট',
  Honey: 'খাঁটি মধু',
  'Flax Seeds': 'তিসি বীজ',
  'Chia Seeds': 'চিয়া সিড',
  Oats: 'ওটস',
  'Boiled Chickpeas': 'সেদ্ধ ছোলা',
  Cucumber: 'শসা',
  Tomato: 'টমেটো',
  Onion: 'পেঁয়াজ',
  'Green Chilli': 'কাঁচা মরিচ',
  Eggs: 'সেদ্ধ ডিম',
  Cilantro: 'ধনেপাতা',
  'Sour Yogurt': 'টক দই',
  Chutney: 'স্পেশাল চাটনি',
  'Chaat Masala': 'চাট মসলা',
  Salt: 'লবণ',
  Pepper: 'গোলমরিচ',
  'Chilli Flakes': 'চিলি ফ্লেক্স',
};

const VARIANT_BN_MAP: Record<string, string> = {
  Mini: 'মিনি',
  Normal: 'নরমাল',
};

const ADDON_BN_MAP: Record<string, string> = {
  'Peanut Butter': 'পিনাট বাটার',
  Chicken: 'চিকেন',
};

const AREA_BN_MAP: Record<string, string> = {
  'Uttara Sector 1 – 7': 'উত্তরা সেক্টর ১ – ৭',
  'Uttara Sector 8 – 14': 'উত্তরা সেক্টর ৮ – ১৪',
  'Uttara Sector 15 – 18': 'উত্তরা সেক্টর ১৫ – ১৮',
  'Uttara DOHS': 'উত্তরা ডিওএইচএস',
  'Airport / Jasimuddin Road': 'এয়ারপোর্ট / জসিমউদ্দিন রোড',
};

const DEFAULT_EN_PRODUCT_SNAPSHOT: Record<
  string,
  { name: string; short_description: string; full_description: string }
> = {
  'prod-001': {
    name: 'Chia Seed Fruit Bowl',
    short_description: 'Soaked Chia Seeds, Milk, Dates, Nuts, Apple, Banana, Pomegranate.',
    full_description:
      'A deliciously creamy and nutrient-dense signature bowl crafted with slowly soaked organic chia seeds folded in chilled fresh milk, layered with soft sweet dates, roasted nuts, sliced crisp apples, ripe bananas, and bursting ruby pomegranate jewels.',
  },
  'prod-002': {
    name: 'Dates Power Muesli Bowl',
    short_description: 'Rolled Oats, Milk, Dates, Nuts, Apple, Banana, Dried Fruits.',
    full_description:
      'Sustained energy in every spoonful. Wholesome rolled oats soaked in refreshing cold milk, blended with caramel-like dates, toasted almond and walnut pieces, juicy apple matchsticks, fresh banana coins, and premium sun-dried fruits.',
  },
  'prod-003': {
    name: 'Fit Energy Ball',
    short_description: 'Almonds, Peanuts, Walnuts, Dates, Honey, Flax Seeds, Chia Seeds, Oats.',
    full_description:
      'Handmade guilt-free protein power truffles. Made strictly with pure ground almonds, roasted peanuts, walnut hearts, Medjool dates, pure wildflower honey, golden flax seeds, whole chia seeds, and fine rolled oats. Box of 4 delicious bites.',
  },
  'prod-004': {
    name: 'Chickpea Protein Bowl',
    short_description:
      'Boiled Chickpeas, Cucumber, Tomato, Onion, Green Chilli, Eggs, Cilantro, Sour Yogurt, Chutney, Chaat Masala, Salt, Pepper, Chilli Flakes.',
    full_description:
      'A vibrant, savory, high-protein powerhouse bowl available in Mini and Normal portions. Perfectly tender organic chickpeas tossed with diced Persian cucumbers, ripe red tomatoes, red onions, chopped green chillies, farm-fresh boiled eggs, fresh cilantro, seasoned with chaat masala, pepper, and chili flakes, completed with probiotic sour yogurt and house tamarind-mint chutney.',
  },
};

export function getLocalizedProduct(product: Product, lang: Language) {
  if (lang === 'bn') {
    const bnDefault = PRODUCT_BN_MAP[product.id];
    const enDefault = DEFAULT_EN_PRODUCT_SNAPSHOT[product.id];

    return {
      name:
        product.name_bn?.trim() ||
        (bnDefault && enDefault && product.name === enDefault.name
          ? bnDefault.name
          : product.name),
      short_description:
        product.short_description_bn?.trim() ||
        (bnDefault && enDefault && product.short_description === enDefault.short_description
          ? bnDefault.short_description
          : product.short_description),
      full_description:
        product.full_description_bn?.trim() ||
        (bnDefault && enDefault && product.full_description === enDefault.full_description
          ? bnDefault.full_description
          : product.full_description),
    };
  }
  return {
    name: product.name,
    short_description: product.short_description,
    full_description: product.full_description,
  };
}

export function getLocalizedIngredient(ingredient: string, lang: Language): string {
  if (lang === 'bn') return INGREDIENT_BN_MAP[ingredient] || ingredient;
  return ingredient;
}

export function getLocalizedVariantName(name: string, lang: Language): string {
  if (lang === 'bn') return VARIANT_BN_MAP[name] || name;
  return name;
}

export function getLocalizedAddOnName(name: string, lang: Language): string {
  if (lang === 'bn') return ADDON_BN_MAP[name] || name;
  return name;
}

export function getLocalizedAreaName(name: string, lang: Language): string {
  if (lang === 'bn') return AREA_BN_MAP[name] || name;
  return name;
}

export function getLocalizedCartItemName(itemName: string, lang: Language): string {
  if (lang === 'en') return itemName;
  let result = itemName
    .replace('Chia Seed Fruit Bowl', 'চিয়া সিড ফ্রুট বাউল')
    .replace('Dates Power Muesli Bowl', 'ডেটস পাওয়ার মুসলি বাউল')
    .replace('Fit Energy Ball', 'ফিট এনার্জি বল')
    .replace('Chickpea Protein Bowl', 'চিকপি প্রোটিন বাউল')
    .replace('(Mini)', '(মিনি)')
    .replace('(Normal)', '(নরমাল)');
  return result;
}
