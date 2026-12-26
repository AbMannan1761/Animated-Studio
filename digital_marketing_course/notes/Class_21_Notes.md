# Class 21: গুগল ট্যাগ ম্যানেজার (GTM) আর্কিটেকচার ও কন্টেইনার সেটআপ (GTM Setup & Tag-Trigger-Variable)
**মডিউল:** মডিউল ৬: ট্র্যাকিং ও অ্যানালিটিক্স - Google Tag Manager (GTM)

## সারসংক্ষেপ
ওয়েবসাইটের কোড পরিবর্তন না করে এবং ওয়েব ডেভেলপারের পেছনে না ঘুরে মার্কেটিং ট্র্যাকিং কোড ম্যানেজ করার আধুনিকতম মাধ্যম হলো গুগল ট্যাগ ম্যানেজার (GTM)।

## মূল শিক্ষণীয় ও সিলেবাস
- গুগল ট্যাগ ম্যানেজার কী এবং কেন এটি আধুনিক অ্যানালিটিক্সের মূল চাবিকাঠি
- জিটিএম অ্যাকাউন্ট ও ওয়েব কন্টেইনার (Container) তৈরি
- ওয়েবসাইটের Head ও Body সেকশনে GTM স্ক্রিপ্ট ইন্সটলেশন
- জিটিএমের ৩টি মূল উপাদান: Tags, Triggers, Variables
- ট্যাগ অ্যাসিস্ট্যান্ট (Tag Assistant) প্রিভিউ ও ডিবাগ মোড মাস্টারি

## বিস্তারিত লেকচার নোট
### ১. জিটিএমের ট্রিনিটি কাঠামো
• Tags: এটি হলো ট্র্যাকিং কোড যা ডাটা পাঠায় (যেমন: GA4 Configuration Tag, Facebook Pixel Tag)। 'কী পাঠাতে হবে?'
• Triggers: এটি নির্ধারণ করে ট্যাগটি কখন চালু হবে (যেমন: All Pages, Button Click, Form Submit, URL Contains 'thank-you')। 'কখন পাঠাতে হবে?'
• Variables: এটি নির্দিষ্ট মান বা তথ্য বহন করে (যেমন: Page URL, Click ID, Form ID, Cart Value)। 'কী তথ্য আছে?'

### ২. প্রিভিউ এবং ডিবাগিং
যেকোনো ট্যাগ লাইভ করার আগে GTM ড্যাশবোর্ডের উপরে 'Preview' বাটনে ক্লিক করে ওয়েবসাইট কানেক্ট করুন। Tag Assistant উইন্ডোতে রিয়েল-টাইমে দেখতে পাবেন কোন ক্লিকে কোন ট্যাগ ফায়ার হচ্ছে এবং কোনটি হচ্ছে না।

### ৩. পাবলিশিং ও ভার্সন কন্ট্রোল
সবকিছু ঠিক থাকলে 'Submit' করে ভার্সন নাম দিন ও 'Publish' করুন। কোনো ভুল হলে এক ক্লিকেই পূর্ববর্তী ভার্সনে রোলব্যাক করা যায়।

## কোড / টেমপ্লেট
```
<!-- Google Tag Manager Head Code -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
```

## 📌 চিটশিট ও প্রো-টিপস
> GTM বেস্ট প্র্যাকটিস:
> প্রতিটি ট্যাগের নামকরণ সুনির্দিষ্ট রাখুন, যেমন: 'GA4 - Event - Purchase' বা 'Meta - Base Pixel - All Pages'। বিল্ট-ইন ভেরিয়েবলস (Click URL, Click Classes, Form ID) আগেই টিক দিয়ে এনাবেল করে রাখুন।

## 🔗 প্রয়োজনীয় লিংক
- [গুগল ট্যাগ ম্যানেজার পোর্টাল](https://tagmanager.google.com/)
- [গুগল ট্যাগ অ্যাসিস্ট্যান্ট ডিবাগ টুল](https://tagassistant.google.com/)
- [সিমো আহাভা (Simo Ahava) অ্যাডভান্সড জিটিএম ব্লগ](https://www.simoahava.com/)