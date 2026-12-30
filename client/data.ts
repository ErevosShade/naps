import replacements from './editorial-links.json' with { type: 'json' }
import filenames from './document-files.json' with { type: 'json' }

export interface Publication {
  id: number
  title: string
  url: string
  type: 'Editorial' | 'Summer' | 'Winter'
  tag: string
  date?: string
  topic?: string
}

// Newest first. Keep IDs stable so saved reading lists still work.
const archive: Publication[] = [
  {
    "id": 101,
    "title": "Sunday",
    "tag": "English",
    "type": "Editorial",
    "url": ""
  },
  {
    "id": 102,
    "title": "Resignation",
    "tag": "English",
    "type": "Editorial",
    "url": ""
  },
  {
    "id": 103,
    "title": "महाशिवरात्रि: भीतर की शांति खोजने की रात",
    "tag": "Hindi",
    "type": "Editorial",
    "url": ""
  },
  {
    "id": 2,
    "title": "Aurora · Issue 3",
    "url": "https://drive.google.com/file/d/1JMYwFRxeLE1hRpfcCvD9ctiJnSSju6hr/view?usp=sharing",
    "type": "Winter",
    "tag": "2025–26",
    "date": "14 Jan"
  },
  {
    "id": 3,
    "title": "Aurora · Issue 2",
    "url": "https://drive.google.com/file/d/1OPqw1Lrzg1f55qYYz3NejThBWpHrLqbN/view?usp=drivesdk",
    "type": "Winter",
    "tag": "2025–26",
    "date": "5 Jan"
  },
  {
    "id": 4,
    "title": "स्वमूल्यांकन",
    "url": "https://docs.google.com/document/d/1AsAZhmPtPidpFOSYLkaBW9Sh5OrBcgvHy6mO-idzuDs/edit?usp=drivesdk",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 5,
    "title": "Aurora · Issue 1",
    "url": "https://drive.google.com/file/d/1sjfRBxc08LmIUzL2Lqhs5SWNpzEkzceA/view?usp=sharing",
    "type": "Winter",
    "tag": "2025–26",
    "date": "29 Dec"
  },
  {
    "id": 6,
    "title": "Durga Puja",
    "url": "https://drive.google.com/file/d/19AGwsK_BcXQ1FpI1V4_VSgt7GxKnKejV/view?usp=sharing",
    "type": "Editorial",
    "tag": "English",
    "topic": "Culture"
  },
  {
    "id": 7,
    "title": "Summer Edition · Issue 4",
    "url": "https://drive.google.com/file/d/1-hCgQmWKQcsEX96uFuy0Re2bsHDut9yV/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2025",
    "date": "21 Jul"
  },
  {
    "id": 8,
    "title": "Summer Edition · Issue 3",
    "url": "https://drive.google.com/file/d/1unKhE2EoRcjNYEKP2d2XNIHpfpseeHMZ/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2025",
    "date": "14 Jul"
  },
  {
    "id": 9,
    "title": "Summer Edition · Issue 2",
    "url": "https://drive.google.com/file/d/179RocfLybXV6Z4CnHFC2cQFNBQS_3lPi/view?usp=sharing",
    "type": "Summer",
    "tag": "2025",
    "date": "8 Jul"
  },
  {
    "id": 10,
    "title": "Summer Edition · Issue 1",
    "url": "https://drive.google.com/file/d/1kpV2AnrVQJFyvFs_8EyXpu1N1b1X25zv/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2025",
    "date": "30 Jun"
  },
  {
    "id": 11,
    "title": "Beneath the Rainbow: India’s Third Gender",
    "url": "",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 12,
    "title": "Discovering Art Through AI: The Ghibli Trend",
    "url": "https://naps2024.vercel.app/editorials/cma9j54tz0000ii04o1bkjq0g",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 13,
    "title": "India 2050: The Bihar Chapter",
    "url": "",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 14,
    "title": "From Hearth to Heroics: Shattering Stereotypes in Sports",
    "url": "",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 15,
    "title": "कुंभः परंपरा, आस्था और संस्कृति का संगमः",
    "url": "",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 16,
    "title": "बजट 2025",
    "url": "",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 17,
    "title": "Winter Edition · Issue 4",
    "url": "https://drive.google.com/file/d/1CxYPb6Amefm25fV5HQK7Pos7-RohD_kR/view?usp=sharing",
    "type": "Winter",
    "tag": "2024–25",
    "date": "1 Feb"
  },
  {
    "id": 18,
    "title": "Winter Edition · Issue 3",
    "url": "https://drive.google.com/file/d/1f_Pc5YSyjhfDCCbe3mbYQyrP4-FrIfGP/view?usp=sharing",
    "type": "Winter",
    "tag": "2024–25",
    "date": "13 Jan"
  },
  {
    "id": 19,
    "title": "Sifting Through 2024: A Mosaic of Divergence",
    "url": "https://drive.google.com/file/d/1b96ZGnxiiQPygWWeshBiI-QX7Q9QUD_r/view?usp=sharing",
    "type": "Editorial",
    "tag": "English",
    "topic": "Year in review"
  },
  {
    "id": 20,
    "title": "Winter Edition · Issue 2",
    "url": "https://drive.google.com/file/d/12-p-CzKaaR7slx1WuON5j6eYB3dkdYOV/view?usp=drive_link",
    "type": "Winter",
    "tag": "2024–25",
    "date": "27 Dec"
  },
  {
    "id": 21,
    "title": "The Grandmaster’s Gambit: Gukesh’s Historic Checkmate",
    "url": "https://drive.google.com/file/d/1c5R8u7dbIvyV8ZePjV565TL-n9EdizVH/view?usp=sharing",
    "type": "Editorial",
    "tag": "English",
    "topic": "Chess"
  },
  {
    "id": 22,
    "title": "Winter Edition · Issue 1",
    "url": "https://drive.google.com/file/d/1cdLj_9dZ-fWFe73GJqjqjCcd1lFZoA7S/view?usp=drive_link",
    "type": "Winter",
    "tag": "2024–25",
    "date": "19 Dec"
  },
  {
    "id": 23,
    "title": "Red for All: A Call for Inclusivity",
    "url": "https://drive.google.com/file/d/1_DkAc1QU8ky9ZTu4nDenrk9zmObaTFhN/view?usp=drivesdk",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 26,
    "title": "From the NAPS blog",
    "url": "https://naps-website.vercel.app/blog/66bdfdcf1abccdaf21fe92f6",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 27,
    "title": "Summer Edition · Issue 4",
    "url": "https://drive.google.com/file/d/1iWO8AW662LLAgLxvNO6X3op2B6Gmqs2k/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2024",
    "date": "31 Jul"
  },
  {
    "id": 28,
    "title": "Summer Edition · Issue 3",
    "url": "https://drive.google.com/file/d/1bHZYRGaAkJwZl-nSqqvioKS-e90vQGm8/view?usp=sharing",
    "type": "Summer",
    "tag": "2024",
    "date": "24 Jul"
  },
  {
    "id": 29,
    "title": "The Silent Epidemic: Kota’s Coaching Culture",
    "url": "https://naps-website.vercel.app/blog/669a03fc9d56d999e6bee8dd",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 30,
    "title": "Summer Edition · Issue 2",
    "url": "https://drive.google.com/file/d/19kWQZMrtiSKbyKxq8FRxbAUk7ahR9ner/view?usp=sharing",
    "type": "Summer",
    "tag": "2024",
    "date": "15 Jul"
  },
  {
    "id": 31,
    "title": "Summer Edition · Issue 1",
    "url": "https://drive.google.com/file/d/1Jl5fCE3rz384aHcCnvcOE8M9WyWN-df1/view?usp=sharing",
    "type": "Summer",
    "tag": "2024",
    "date": "7 Jul"
  },
  {
    "id": 32,
    "title": "गंगा नदी: मोक्षदायिनी या प्रदूषण का केंद्र",
    "url": "https://naps-website.vercel.app/blog/667f91569d56d999e6bec16d",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 33,
    "title": "Revolution or Disruption? The Impact of AI on Jobs",
    "url": "https://naps-website.vercel.app/blog/667bbc149d56d999e6beb873",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 34,
    "title": "From Bench to Ballot: Ethics, Ambitions, and Post-Retirement Relevance",
    "url": "https://naps-website.vercel.app/blog/666adb749d56d999e6bea3c8",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 35,
    "title": "DECIPHERING THE EPITHET: AFGHANISTAN'S LEGACY AS “GRAVEYARDS OF EMPIRE”",
    "url": "https://naps-website.vercel.app/blog/66407125ead4c6cf2cd1b8d3",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 36,
    "title": "ELECTORAL BONDS",
    "url": "https://naps-website.vercel.app/blog/65ea32eaae4a42de5630af28",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 37,
    "title": "Deslizarse · Issue 4",
    "url": "https://drive.google.com/file/d/1sQckphskwS75Ymanlri87VxrEqL_S7nv/view?usp=drivesdk",
    "type": "Winter",
    "tag": "2023–24"
  },
  {
    "id": 38,
    "title": "Deslizarse · Issue 3",
    "url": "https://drive.google.com/file/d/1ZK2KZ9Y_hRWWDBlw3oCF0iaNSSPvTIdN/view?usp=drivesdk",
    "type": "Winter",
    "tag": "2023–24"
  },
  {
    "id": 39,
    "title": "Deslizarse · Issue 2",
    "url": "https://drive.google.com/file/d/1H0AtWNz1iAnEgoG0SurStjg9GTm8I10t/view?usp=drivesdk",
    "type": "Winter",
    "tag": "2023–24"
  },
  {
    "id": 40,
    "title": "Deslizarse · Issue 1",
    "url": "https://drive.google.com/file/d/12PGcOvQ8XF_l4p6o-ykV1A7ry2W2UJ-X/view?usp=drivesdk",
    "type": "Winter",
    "tag": "2023–24"
  },
  {
    "id": 41,
    "title": "UNWRAPPING THE MAGIC: WHY WE NEED MORE THAN CLICHES THIS CHRISTMAS",
    "url": "https://naps-website.vercel.app/blog/658a365a98ae8eefd8235585",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 42,
    "title": "The Gaza Conundrum: Palestine, Israel and the Actual Path to Peace",
    "url": "https://naps-website.vercel.app/blog/6555b29d98ae8eefd823426b",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 43,
    "title": "Soil and Struggles Unrecognised: Exclusion Amidst Devotion",
    "url": "https://naps-website.vercel.app/blog/6531ec6b62edf63796799595",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 44,
    "title": "राष्ट्र भाषा हिन्दी: एकता या अन्याय",
    "url": "https://naps-website.vercel.app/blog/6504aaaacf4b6336d1a4c405",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 46,
    "title": "Quintessence · Issue 4",
    "url": "https://drive.google.com/file/d/13W4RqG_-DqY0AmVwHynn7IVh7WCYMck9/view?usp=sharing",
    "type": "Summer",
    "tag": "2023",
    "date": "7 Aug"
  },
  {
    "id": 47,
    "title": "Quintessence · Issue 3",
    "url": "https://drive.google.com/file/d/1SFqIdeuf6QH8FtJkYQ-rATdOHGosIFNC/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2023",
    "date": "30 Jul"
  },
  {
    "id": 48,
    "title": "Quintessence · Issue 2",
    "url": "https://drive.google.com/file/d/1vPOZExwkvyMWgy6NgA3ZKh1tJZKKYBLd/view?usp=sharing",
    "type": "Summer",
    "tag": "2023",
    "date": "9 Jul"
  },
  {
    "id": 49,
    "title": "Quintessence · Issue 1",
    "url": "https://drive.google.com/file/d/1dQn8hnew8BEKmCl3x9otdPd5K-Lcwwm7/view?usp=drivesdk",
    "type": "Summer",
    "tag": "2023",
    "date": "3 Jul"
  },
  {
    "id": 50,
    "title": "Unveiling Minds of Students",
    "url": "https://naps-website.vercel.app/blog/648b69bd757cf04670182309",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 51,
    "title": "Rebuilding trusts in NFT",
    "url": "https://naps-website.vercel.app/blog/6483b67c757cf04670182078",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 52,
    "title": "Is Love a Social Construct",
    "url": "https://naps-website.vercel.app/blog/64774dc4757cf04670181ca7",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 53,
    "title": "The Transient Strokes and Timeless Echoes of Art",
    "url": "https://naps-website.vercel.app/blog/647357e8757cf04670181963",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 54,
    "title": "The Grappling Dilemma: An Analysis of the Ongoing Wrestlers' Protest in India",
    "url": "https://naps-website.vercel.app/blog/64724baf757cf04670181815",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 55,
    "title": "Cricket for All: The Democratization of a Classic Game.",
    "url": "https://naps-website.vercel.app/blog/646a3c3b757cf046701812f5",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 57,
    "title": "Fierce Feminine Figures: Sita and Draupadi as Symbols of Strength and Resilience",
    "url": "https://naps-website.vercel.app/blog/640920065cd3469da42e5c18",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 59,
    "title": "भारत विमर्श",
    "url": "https://naps-website.vercel.app/blog/63ce12225cd3469da42e2217",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 60,
    "title": "THE PLATTER OF POWER",
    "url": "https://naps-website.vercel.app/blog/63cc6cf75cd3469da42e16ae",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 61,
    "title": "The dying Indian arts",
    "url": "https://naps-website.vercel.app/blog/63c0ccf6c09112858317dead",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 62,
    "title": "ChatGPT and the Exponential Rise of AI",
    "url": "https://naps-website.vercel.app/blog/63b032dac09112858317c2e3",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 63,
    "title": "Anti-Hijab Protests: A Desperate Call for Change",
    "url": "https://naps-website.vercel.app/blog/63ac599ac09112858317b46b",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 64,
    "title": "भारतेन्दु हरिश्चंद्र: आधुनिक हिंदी के पितामह",
    "url": "https://naps-website.vercel.app/blog/63aae89ec09112858317a70e",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 65,
    "title": "The Mysterious Feline",
    "url": "https://naps-website.vercel.app/blog/63a95a31c091128583177daa",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 66,
    "title": "The Bewildering Economics of Christmas",
    "url": "https://naps-website.vercel.app/blog/63a87124c09112858317783e",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 67,
    "title": "The Magic of Messi: A retrospective on the career of the greatest footballer of our time.",
    "url": "https://naps-website.vercel.app/blog/63a5d91ac09112858317734c",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 68,
    "title": "The Intersection of AR, VR, 5G and Edge Computing",
    "url": "https://naps-website.vercel.app/blog/63a446bbc091128583176afd",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 69,
    "title": "Euthanasia Conundrum",
    "url": "https://naps-website.vercel.app/blog/63a1ae62c091128583175deb",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 70,
    "title": "MEN: The Voices That Are Heard But Never Listened",
    "url": "https://naps-website.vercel.app/blog/6394b324c091128583174717",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 72,
    "title": "MARILYN MONROE: THE PLATINUM PHANTASM",
    "url": "https://naps-website.vercel.app/blog/6368113bc09112858316e5ec",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 73,
    "title": "महापर्व छठ पूजा : संस्कृति और विज्ञान का संगम",
    "url": "https://napsbit.wordpress.com/2022/10/30/chhath-puja/",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 76,
    "title": "The Mysterious Power Of Yin-Yang",
    "url": "https://napsbit.wordpress.com/2022/10/07/yin-yang/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 77,
    "title": "Durga Puja: From Emotion to Commercialisation",
    "url": "https://napsbit.wordpress.com/2022/10/03/durga-puja-2022/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 78,
    "title": "भारतीय प्रगतिवाद की पटकथा – हीरक जयंती विशेष",
    "url": "https://napsbit.wordpress.com/2022/08/15/hirak-jayanti-vishesh/",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 80,
    "title": "Summer Edition · Issue 5",
    "url": "https://rb.gy/esae7f",
    "type": "Summer",
    "tag": "2022",
    "date": "12 Jul"
  },
  {
    "id": 81,
    "title": "Summer Edition · Issue 4",
    "url": "https://rb.gy/8ezanu",
    "type": "Summer",
    "tag": "2022",
    "date": "5 Jul"
  },
  {
    "id": 82,
    "title": "Summer Edition · Issue 3",
    "url": "https://rb.gy/mycbmo",
    "type": "Summer",
    "tag": "2022",
    "date": "28 Jun"
  },
  {
    "id": 83,
    "title": "The Vying Strife of Medical Entrances",
    "url": "https://napsbit.wordpress.com/2022/06/24/medical-entrances/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 84,
    "title": "Music, Politics, and Emotions",
    "url": "https://napsbit.wordpress.com/2022/06/21/music/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 85,
    "title": "Summer Edition · Issue 2",
    "url": "https://rb.gy/6lzny1",
    "type": "Summer",
    "tag": "2022",
    "date": "21 Jun"
  },
  {
    "id": 86,
    "title": "Summer Edition · Issue 1",
    "url": "https://surl.li/cesok",
    "type": "Summer",
    "tag": "2022",
    "date": "13 Jun"
  },
  {
    "id": 87,
    "title": "Beauty Pageants: A Mortification to Womanhood?",
    "url": "https://napsbit.wordpress.com/2022/06/07/beauty-pageants/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 88,
    "title": "Reverence To The Rhapsodic Genius: KK",
    "url": "https://napsbit.wordpress.com/2022/06/02/kk/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 89,
    "title": "Pride: A Riot of Love and Hatred",
    "url": "https://napsbit.wordpress.com/2022/06/01/pride/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 90,
    "title": "The Existential Cinematography of Wong Kar Wai",
    "url": "https://napsbit.wordpress.com/2022/05/27/wong-kar-wai/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 91,
    "title": "India Walking A Tightrope",
    "url": "https://napsbit.wordpress.com/2022/05/22/india-walking-a-tightrope/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 92,
    "title": "Culminating To the Zenith: The Thomas Cup Saga",
    "url": "https://napsbit.wordpress.com/2022/05/18/thomas-cup/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 93,
    "title": "An Ode to the Melodious Nightingale of India: Lata Mangeshkar",
    "url": "https://napsbit.wordpress.com/2022/02/10/lata-mangeshkar/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 94,
    "title": "Envisioning The Economy: Union Budget 2022",
    "url": "https://napsbit.wordpress.com/2022/02/05/union-budget-2022/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 95,
    "title": "मैं भारतीय हूँ",
    "url": "https://napsbit.wordpress.com/2022/01/26/mai-bharatiya-hu/",
    "type": "Editorial",
    "tag": "Hindi"
  },
  {
    "id": 97,
    "title": "Ciné Des Dossiers: English Webseries 2021",
    "url": "https://napsbit.wordpress.com/2022/01/08/english-webseries-2021/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 98,
    "title": "Societal Revamp Through Pop Culture",
    "url": "https://napsbit.wordpress.com/2022/01/06/revamp-pop-culture/",
    "type": "Editorial",
    "tag": "English"
  },
  {
    "id": 99,
    "title": "Secularism: Its History And Repercussions",
    "url": "https://napsbit.wordpress.com/2022/01/05/secularism/",
    "type": "Editorial",
    "tag": "English"
  }
]

const verified: Record<string, string> = replacements
const files: Record<string, string> = filenames
const pdfs = import.meta.env?.MODE
  ? import.meta.glob<string>('./docs/*.pdf', { eager: true, query: '?url&no-inline', import: 'default' })
  : {}
export const publications = archive.map(item => {
  const pdf = pdfs['./docs/' + files[item.id]]
  if (pdf) return { ...item, url: pdf }
  const url = verified[item.id]
  return !item.url && item.type === 'Editorial' && url ? { ...item, url } : item
})
