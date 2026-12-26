// src/reviewsData.js
// Curated 5-star patient reviews and real clinic video testimonials displayed in the home page slider.
// To add more 5-star Google reviews verbatim, append an object below with:
// { id, authorName, text, rating: 5, sourceLabel: '5-Star Google Review', isQuote: true, authorUri }

export const GOOGLE_BUSINESS_URL =
  'https://www.google.com/search?q=Hair+Transplant+Institute+(HTI)&stick=H4sIAAAAAAAA_-NgU1I1qDC2SElLSktMNTU3MUxKSzO2MqhIMk4ySDRJMUszSbRIS7RMWcQq75GYWaQQUpSYV1yQk5hXouCZV1ySWVJakqqg4RHiqQkAty2HLksAAAA&hl=en-GB&mat=CRD-i3Cv7_glElMB88OiL-QxbzRtxlvXOlmyTRmALEr-U1vg5T1srpcz5eXf8pwaJ2FKP4vpAxAGYlpB7ueNaQshZMFWATZB2cdM5Ttpx3VZ_Dj2BpU_7DHvZ1FcIw&authuser=0&ved=2ahUKEwjW5_TE4vGYAxVeh_0HHWqcF1YQ-MgIegQIOhAT';

export const PATIENT_FIVE_STAR_REVIEWS = [
  {
    id: 'review-ali-khan',
    authorName: 'Ali Khan',
    text: 'I just got an FUE hair transplant with them and I am very happy with how the procedure went. If you are considering a transplant, I would recommend Hair Transplant Institute.',
    rating: 5,
    sourceLabel: '5-Star Patient Review',
    isQuote: true,
    authorUri: GOOGLE_BUSINESS_URL,
  },
  {
    id: 'review-dr-abaseen-yousafzai',
    authorName: 'Prof. Dr. Abaseen Yousafzai',
    text: 'Shares his candid first-hand review and experience with Dr. Mohammad Humayun Mohmand at Hair Transplant Institute Islamabad, reflecting on surgical professionalism and patient trust.',
    rating: 5,
    sourceLabel: 'Verified Video Testimonial',
    isQuote: false,
    watchPath: '/videos/prof-dr-abaseen-yousafzai-review-dr-humayun-hti',
  },
  {
    id: 'review-joe-ricardo',
    authorName: 'Joe Ricardo',
    text: 'Verified patient experience covering initial consultation clarity, procedure comfort, and attentive post-operative recovery care at Hair Transplant Institute Islamabad.',
    rating: 5,
    sourceLabel: 'Verified Video Testimonial',
    isQuote: false,
    watchPath: '/videos/joe-ricardo-hair-transplant-review-hti-islamabad',
  },
  {
    id: 'review-haroon-rasheed',
    authorName: 'Haroon Rasheed',
    text: 'Discusses choosing a surgeon-led hair transplant center in Islamabad, supportive post-procedure follow-up, and natural-looking density with the HTI surgical team.',
    rating: 5,
    sourceLabel: 'Verified Video Testimonial',
    isQuote: false,
    watchPath: '/videos/haroon-rasheed-hair-transplant-experience-hti',
  },
  {
    id: 'review-zeeshan',
    authorName: 'Zeeshan',
    text: 'Documented hair restoration journey showing visible progress from thinning hair to natural fullness with realistic hairline framing at Hair Transplant Institute Islamabad.',
    rating: 5,
    sourceLabel: 'Verified Video Story',
    isQuote: false,
    watchPath: '/videos/zeeshan-hair-transplant-journey-transformation-hti',
  },
];
