// src/galleryData.js
import img1 from './Images/Cricketerdata/3.webp'; 
import img2 from './Images/Cricketerdata/2.webp'; 
import ChWajahatBefore from './Images/Ch Wajahat FUE After.webp'; 
import ChWajahatAfter from './Images/Ch Wajahat FUE Before.webp'; 
import MasabAnwarAfter from './Images/Masab Anwar FUE After.webp'; 
import MasabAnwarBefore from './Images/Masab Anwar FUE Before.webp'; 
import MuhammadSaadAfter from './Images/Muhammad Saad After.webp'; 
import MuhammadSaadBefore from './Images/Muhammad Saad Before.webp'; 
import NaveedMalikAfter from './Images/Naveed Malik After.webp'; 
import NaveedMalikBefore from './Images/Naveed Malik Before.webp'; 
import RanaNaveedAfter from './Images/RanaNaveedAfter.webp'; 
import RanaNaveedBefore from './Images/RanaNaveedBefore.webp'; 
import RashidJanjuaAfter from './Images/Rashid Janjua FUE After.webp'; 
import RashidJanjuaBefore from './Images/Rashid Janjua FUE Before.webp'; 
import SufianNaeemAfter from './Images/Sufian Naeem FUT After.webp'; 
import SufianNaeemBefore  from './Images/Sufian Naeem FUT Before.webp'; 
import ZainulAbdinAfter from './Images/Zain ul Abdin FUE After.webp'; 
import ZainulAbdinBefore from './Images/Zain ul Abdin FUE Before.webp'; 
import newpat1aft from './Images/newpat1aft.webp'; 
import newpat1bef  from './Images/newpat1bef.webp'; 
import newpat2aft from './Images/newpat2aft.webp'; 
import newpat2bef from './Images/newpat2bef.webp'; 
import newpat3aft from './Images/newpat3aft.webp'; 
import newpat3bef  from './Images/newpat3bef.webp'; 
import newpat4aft from './Images/newpat4aft.webp'; 
import newpat4bef  from './Images/newpat4bef.webp'; 
import newpat5aft from './Images/newpat5aft.webp'; 
import newpat5bef  from './Images/newpat5bef.webp';
import newpat6aft from './Images/newpat6aft.webp'; 
import newpat6bef  from './Images/newpat6bef.webp';
import newpat7aft from './Images/newpat7aft.webp'; 
import newpat7bef  from './Images/newpat7bef.webp'; 


export const galleryData = {
  "hair-loss": {
    title: "Hair Loss Surgery Gallery",
    description: "Explore our successful hair restoration cases for men.",
    images: [


      { id: 1,  before: img1 ,
          after: img2 },
      { id: 2,  before: MasabAnwarBefore ,
          after: MasabAnwarAfter },
      { id: 3,  before: MuhammadSaadBefore ,
          after: MuhammadSaadAfter },
      { id: 4,  before: NaveedMalikBefore ,
          after: NaveedMalikAfter },
      { id: 5,  before: newpat1bef ,
          after: newpat1aft },
      { id: 6,  before: newpat2bef ,
          after: newpat2aft },
      { id: 7,  before: newpat3bef ,
          after: newpat3aft },
    ]
  },
  "hairline-lowering": {
    title: "Hairline Lowering Gallery",
    description: "See the transformation results for hairline advancement procedures.",
    images: [
       { id: 1,  before: ChWajahatAfter ,
          after: ChWajahatBefore },
      { id: 2, before: RashidJanjuaBefore ,
          after: RashidJanjuaAfter },
      { id: 3, before: SufianNaeemBefore ,
          after: SufianNaeemAfter },
      { id: 4, before: ZainulAbdinBefore ,
          after: ZainulAbdinAfter },
          { id: 5,  before: newpat4aft  ,
          after: newpat4bef },
          { id: 6,  before: newpat5bef ,
          after: newpat5aft },
          { id: 7,  before: newpat6bef ,
          after: newpat6aft },
          { id: 8,  before: newpat7bef ,
          after: newpat7aft },
    ]
  }
};