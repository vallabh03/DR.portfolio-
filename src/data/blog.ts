
export type BlogPost = {
  slug: string
  title: string
  date: string
  summary: string
  body: string
  image?: string
  draft?: boolean
}

export const posts: BlogPost[] = [
  {
    slug: "persistent-mouth-ulcers-oral-cancer-specialist",
    title:
      "Persistent Mouth Ulcers: When Should You Consult an Oral Cancer Specialist?",
    date: "2026-12-12",
    summary:
      "Learn about persistent mouth ulcers, warning signs of oral cancer, specialist evaluation, diagnosis and available treatment options.",
    image: "/images/persistent-mouth-ulcers.png",
    body: `
## What Are Persistent Mouth Ulcers?

Mouth ulcers are sores that develop on the soft tissues inside the mouth, including the tongue, inner cheeks, gums and lips. They may occur due to accidental biting, irritation, infections or other underlying conditions.

Most ordinary mouth ulcers heal within a short period. However, an ulcer that does not heal, repeatedly returns or gradually changes in appearance should not be ignored. Persistent mouth ulcers may sometimes indicate an underlying condition that requires medical evaluation, including oral cancer.

## When Should You Be Concerned About a Mouth Ulcer?

Not every mouth ulcer is a sign of cancer. However, certain symptoms require attention from a qualified specialist.

You should consider consulting a specialist if you notice:

- **Non-healing ulcers:** A mouth ulcer that does not heal over time.
- **Recurring sores:** Ulcers that repeatedly develop in the same area.
- **Unusual tissue changes:** A persistent white or red patch, thickening or lump inside the mouth.
- **Difficulty swallowing:** Discomfort or difficulty while swallowing food or liquids.
- **Persistent pain:** Continuous pain or irritation in the mouth.
- **Neck swelling:** An unexplained lump or swelling in the neck.

Early evaluation helps identify the cause of these symptoms and determine whether further investigation is necessary.

## What Is Oral Cancer and Which Areas Can It Affect?

Oral cancer refers to cancer that develops in the tissues of the mouth. It can affect different areas, including the tongue, inner cheeks, gums, floor of the mouth, roof of the mouth and lips.

Some symptoms may resemble common dental or oral problems. This is why persistent changes in the mouth should be assessed by an experienced oral and head and neck cancer specialist.

## How Is Persistent Mouth Ulcer Evaluated?

The evaluation begins with a detailed clinical examination. The specialist assesses the ulcer, its location, appearance and duration, along with other symptoms.

Depending on the findings, the evaluation may include:

- **Clinical examination:** Assessment of the mouth, tongue and surrounding tissues.
- **Diagnostic assessment:** Further investigations based on the clinical findings.
- **Biopsy and reports:** A tissue sample may be examined when required to establish a diagnosis.
- **Treatment planning:** The specialist develops an appropriate treatment plan based on the diagnosis and individual condition.

A timely consultation can help determine whether the ulcer is harmless or requires further medical attention.

## What Are the Treatment Options for Oral Cancer?

Treatment depends on the type, location and stage of the cancer, as well as the patient's overall condition.

Depending on the individual case, treatment may involve:

- **Tumour removal:** Surgery to remove the cancerous growth.
- **Neck lymph node management:** Evaluation and treatment of lymph nodes when necessary.
- **Neck dissection:** A surgical procedure to remove affected lymph nodes in selected cases.
- **Reconstruction:** Surgical reconstruction to restore the appearance and function of affected areas.
- **Multidisciplinary treatment:** Coordinated care involving specialists from different medical disciplines.

The treatment approach is planned according to the patient's diagnosis and clinical requirements.

## Why Is Functional Recovery Important After Oral Cancer Surgery?

Treatment of oral cancer is not limited to removing the tumour. Preserving or restoring important functions is also an important part of care.

Depending on the area affected, treatment planning may consider:

- Speech and communication.
- Chewing and swallowing.
- Facial appearance.
- Reconstruction of affected tissues.
- Overall quality of life.

A carefully planned surgical approach aims to address the disease while considering the patient's functional recovery.

## Frequently Asked Questions

### Does every persistent mouth ulcer indicate cancer?

No. Many mouth ulcers are caused by non-cancerous conditions. However, an ulcer that does not heal or shows unusual changes should be evaluated by a specialist.

### When should I consult an oral cancer specialist?

You should seek medical evaluation if an ulcer persists, repeatedly returns or is associated with unusual tissue changes, persistent pain, swallowing difficulty or neck swelling.

### Which areas can oral cancer affect?

Oral cancer can affect the tongue, inner cheeks, gums, floor of the mouth, roof of the mouth and lips.

### Is surgery necessary for all oral cancer patients?

Not necessarily. Treatment depends on the diagnosis, location and stage of the cancer. The specialist will recommend an appropriate treatment plan.

### Is reconstruction possible after oral cancer surgery?

Reconstruction may be considered when surgery affects tissues involved in appearance or function. The approach depends on the individual surgical requirements.

## Consult Dr. Abhinav Thaduri for Persistent Mouth Ulcers

If you have a mouth ulcer that is not healing or notice unusual changes inside your mouth, timely evaluation by a specialist is important.

**Dr. Abhinav Thaduri** is a Consultant Head and Neck Surgical Oncologist at Continental Hospitals, Hyderabad. He holds MBBS, MS (ORL-HNS) and M.Ch (Head & Neck Surgery & Oncology) qualifications.

For consultation and evaluation:

**Doctor:** Dr. Abhinav Thaduri  
**Speciality:** Head and Neck Surgical Oncology  
**Hospital:** Continental Hospitals, Continental Cancer Centre  
**Address:** Plot No. 3, Road No. 2, Financial District, Gachibowli, Nanakramguda, Hyderabad, Telangana 500032  
**Phone:** +91 77801 61363  
**Email:** dr.abhinavthaduri.hnonco@gmail.com  
**Consultation Hours:** Monday–Saturday, 9:00 AM–5:00 PM

Seek professional medical advice for persistent or concerning oral symptoms.

---

*Medical Disclaimer: This article is intended for general educational purposes only. It does not replace professional medical advice, diagnosis or treatment. Please consult a qualified healthcare professional for individual medical concerns.*
`,
  },
]

export const publishedPosts = posts
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export const findPost = (slug: string | undefined) =>
  publishedPosts.find((p) => p.slug === slug)

export const postPath = (p: BlogPost) => `/blog/${p.slug}`

export function formatPostDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export const readingMinutes = (body: string) =>
  Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200))
