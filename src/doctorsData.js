// src/doctorsData.js


import DrHumayonSaeed from './Images/Dr_Humayun_Portrait.webp';
import SecondDoctor from './Images/Dr_Shahrukh_Portrait.webp';
import DrZahra from './Images/Dr_Zahra_Aslam-removebg-preview.webp';
import ChWajahatBefore from './Images/Ch Wajahat FUE After.webp'; 
import ChWajahatAfter from './Images/Ch Wajahat FUE Before.webp';
import MasabAnwarAfter from './Images/Masab Anwar FUE After.webp'; 
import MasabAnwarBefore from './Images/Masab Anwar FUE Before.webp'; 
export const doctors = [
  {
    id: "Humayun-Saeed",
    name: "Dr. Humayun ",
    title: "Founder & Medical Director",
    image: DrHumayonSaeed, // Main Image
    
    shortBio: "As one of only 11 surgeons worldwide selected by the International Society of Hair Restoration Surgery (ISHRS) as a fellowship supervisor and mentor, Dr. Humayun Mohmand is an internationally recognized Plastic, Cosmetic, and Hair Restoration Surgeon with more than two decades of experience.He is a Fellow of the Royal College of Surgeons of Edinburgh (FRCS Ed), a Diplomate of the American Board of Hair Restoration Surgery (ABHRS), and a Fellow of the International Society of Hair Restoration Surgery (FISHRS). His career in hair restoration spans more than 20 years, with extensive experience in advanced hair restoration, natural hairline design, FUE and FUT techniques, and complex restoration of the scalp and facial hair.An active educator and contributor to the international hair-restoration community, Dr. Humayun has served as faculty and mentor for international training programs and has contributed to multiple international publications and scientific presentations. His practice is defined by meticulous planning, surgical precision, natural-looking results, and a patient-first approach to aesthetic and restorative surgery.",
    journey: "Dr. Humayun Mohmand’s journey in Plastic Surgery and Hair Restoration spans more than two decades. After completing his medical education at Ayub Medical College, Peshawar University, he pursued his surgical training in the United Kingdom and obtained his FRCS from the Royal College of Surgeons of Edinburgh. Following his training, he continued his career in Plastic Surgery in the UK before returning to Pakistan in 2000 and establishing his aesthetic surgical practice.His journey in hair restoration also began in 2000, at a time when the field was still developing internationally. He presented his early work in hair restoration in 2002 and presented on FUE in an Asian patient as early as 2003. Over the years, his work has focused particularly on natural hairline design, hair restoration in challenging cases, and restoration of the moustache, beard, eyebrows, and hair affected by burns.Beyond clinical practice, Dr. Humayun has remained actively involved in advancing education in aesthetic and hair restoration surgery. He founded the Academy of Aesthetic Medicine & Surgery in 2013, creating a platform for doctors in Pakistan to access international teaching, hands-on training, workshops, and academic exchange.Today, he continues to combine clinical practice, teaching, research, and international academic engagement, while mentoring the next generation of surgeons in hair restoration.",
    education: "Dr. Humayun Mohmand is a Fellow of the Royal College of Surgeons of Edinburgh (FRCS Ed), a Diplomate of the American Board of Hair Restoration Surgery (ABHRS), and a Fellow of the International Society of Hair Restoration Surgery (FISHRS). He was among the early physicians to receive Fellowship status from the ISHRS and has been a long-standing member and contributor to the international hair-restoration community.His professional experience includes extensive work in aesthetic plastic surgery and hair restoration, with particular expertise in natural hairline design, FUE and FUT techniques, facial hair restoration, and complex hair-restoration cases. His academic contributions include numerous publications and presentations in cosmetic surgery and hair restoration.Dr. Humayun has also contributed to the field through international teaching and professional leadership. He has served as faculty for international hair-restoration educational programs, including the Orlando Live Surgery Workshop, and has held leadership roles within regional hair-restoration organizations. He has also served on ISHRS committees, including the Fellowship Training Committee.His contributions to hair restoration have been recognized through international professional distinctions, including a Best Technique Award and recognition as “Surgeon of the Month.” He has also been involved in international academic programs as a speaker and faculty member, presenting his experience and techniques to fellow physicians.",
    
    // --- UPDATED WORKING IMAGES ---
    beforeImage: ChWajahatAfter, // Man before
    afterImage: ChWajahatBefore, // Man after (Happy)
    caseStudy: "A 26-year-old patient underwent a 3,571-graft FUE dense-pack procedure to restore a high hairline and enhance thinning frontotemporal areas."
  },
 
  {
    id: "dr-ali",
    name: "Dr. Shahrukh",
    title: "Hair Transplant Specialist",
    image: SecondDoctor,
    
    shortBio:"Dr. Shahrukh Mohmand is a Plastic and Reconstructive Surgeon specializing in aesthetic surgery and hair restoration. He is a Fellow of the College of Physicians and Surgeons of Pakistan (FCPS), a member of the Pakistan Association of Plastic Surgeons (PAPS) and ICOPLAST, and an Associate Member of the International Society of Hair Restoration Surgery (ISHRS) and the Hair Restoration Society of Pakistan (HRSP).An active national and international speaker, Dr. Shahrukh has presented at leading professional conferences.His clinical interests include hair restoration, hairline design, and aesthetic plastic surgery, with a focus on precision, natural-looking results, and individualized patient care.Combining formal training in plastic and reconstructive surgery with specialized expertise in hair restoration, he brings a contemporary, surgeon-led approach to aesthetic medicine and surgical care.",
    journey: "As a second-generation Plastic Surgeon, Dr. Shahrukh Mohmand was introduced to the world of reconstructive and aesthetic surgery from an early stage. Growing up around surgical practice, he developed an appreciation for the precision, discipline, and artistry that define the specialty.He pursued his own path in Plastic and Reconstructive Surgery, completing his specialist training and FCPS while gaining broad experience across reconstructive, aesthetic, and surgical disciplines. Today, he practices as a Plastic and Hair Restoration Surgeon, combining the principles of plastic surgery with a specialized focus on natural, refined aesthetic outcomes.His journey has also extended beyond the operating room into academic medicine and professional education, with national and international presentations, research publications, and continued engagement with the global plastic surgery and hair restoration community.",
    education : "Dr. Shahrukh Mohmand is a Fellow of the College of Physicians and Surgeons of Pakistan (FCPS) in Plastic Surgery. He is a member of the Pakistan Association of Plastic Surgeons (PAPS) and ICOPLAST, and an Associate Member of the International Society of Hair Restoration Surgery (ISHRS) and the Hair Restoration Society of Pakistan (HRSP).His areas of expertise include aesthetic plastic surgery, hair restoration, hairline design, and contemporary surgical approaches to achieving natural-looking results. His practice is guided by meticulous planning, surgical precision, and an individualized approach to each patient.An active national and international speaker, Dr. Shahrukh has presented at professional conferences and contributed to multiple international publications. He remains committed to continued education and advancing his practice through contemporary techniques, evidence-based medicine, and international collaboration.",
    
    // --- UPDATED WORKING IMAGES ---
    beforeImage: MasabAnwarBefore, 
    afterImage: MasabAnwarAfter,
    caseStudy: "A 28-year-old patient received 3,188 grafts in a single FUE session to restore thinning hair and increase density in the frontal, midscalp, and crown areas."
  }


   // {
  //   id: "sahar-nadimi",
  //   name: "Dr. Zahra Aslam",
  //   title: "Hair Restoration Surgeon",
  //   image: DrZahra,
    
  //   shortBio: "Dr. Zahra Aslam is an award-winning and board-certified Plastic Cosmetic and Hair Restoration Surgeon, known for her expertise in advanced hair restoration procedures. She is dedicated to delivering safe, effective, and personalized treatments, helping patients restore not only their hair but also their confidence. Her work reflects a strong commitment to excellence, precision, and natural-looking results.",
  //   journey: "With a patient-centered approach, Dr. Zahra has built her career around modern and innovative hair restoration techniques. She specializes in procedures such as FUE, FUT, Hybrid Hair Transplants, PRP Therapy, and regenerative treatments. Over the years, she has developed a reputation for achieving natural hairlines, optimal density, and long-lasting outcomes by combining advanced medical knowledge with aesthetic detail.",
  //   education: "Dr. Zahra Aslam holds an MBBS degree along with an MS in Plastic & Reconstructive Surgery. She is also an active member of the Hair Restoration Society, staying updated with the latest advancements and best practices in her field.",
    
  //   // --- UPDATED WORKING IMAGES ---
  //   beforeImage: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&auto=format&fit=crop&q=60", // Woman before
  //   afterImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=60", // Woman after
  //   caseStudy: "The patient presented with thinning across the crown area. Dr. Nadimi utilized a non-shaven FUE technique to increase density without downtime, restoring volume and confidence."
  // },
];