/* معاينة اللينك في واتساب وفيسبوك تقرأ الـ HTML من غير JavaScript،
   فهنا نكتب اسم العيادة في العنوان قبل إرسال الصفحة. يعمل على Vercel فقط.
   بدون ‎?c، أو مع slug غير موجود، أو عند أي خطأ: الصفحة تُرسل كما هي. */
import "./clinics.js";

export const config = { matcher: ["/", "/index.html", "/admin.html"] };

const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export default async function middleware(request) {
  const url = new URL(request.url);
  const c = globalThis.findClinic(url.searchParams.get("c"));
  if (!c) return;
  try {
    // نفس الصفحة بدون ‎?c، فلا يتكرر الاستدعاء. الـ cookie لازم لروابط الـ preview المحمية
    const cookie = request.headers.get("cookie");
    const page = await fetch(url.origin + url.pathname, { headers: cookie ? { cookie } : {}, redirect: "manual" });
    if (!page.ok) return;
    const admin = url.pathname === "/admin.html";
    const title = esc(admin ? "لوحة تحكم " + c.name : c.full);
    const real = !!c.facts, img = c.photo || c.shots?.[0]?.[0] || c.logo;
    const desc = esc(real ? "تصوّر مقترح، وليس الموقع الرسمي. " + (admin ? "نسخة عرض للوحة التحكم" : c.intro) : admin ? "نسخة عرض للوحة تحكم الموقع" : "علاج وتجميل الأسنان في " + c.city + ". الخدمات والأسعار والحجز عبر واتساب.");
    const html = (await page.text()).replace(/<title([^>]*)>[^<]*<\/title>/, (_, attrs) =>
      `<title${attrs}>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">${img ? `
<meta property="og:image" content="${url.origin}/${esc(img)}">` : ""}`);
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", ...(real && { "x-robots-tag": "noindex" }) } });
  } catch (e) {
    console.error("middleware:", e);
  }
}
