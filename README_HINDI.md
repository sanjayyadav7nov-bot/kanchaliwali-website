# Kanchaliwali website: launch guide

Is folder mein poori website hai: dukaan, cart, Razorpay payment, aur policy pages.
Payment ke liye aapko apne Razorpay keys daalni hain. Bina keys ke "Pay" kaam nahi karega.

## Step 1: Razorpay account (payment lene ke liye)
1. razorpay.com par business account banayein.
2. KYC poora karein: PAN, bank account, business details. Website ka link aur policy pages maange jate hain (policies.html mein hain).
3. Dashboard > Account & Settings > API Keys se **Test keys** banayein. Do cheezein milengi: Key ID (rzp_test_...) aur Key Secret.
4. Key Secret kisi ko na dikhayein aur kabhi website ki file mein na likhein.

## Step 2: Apni details bharein
Folder ki files (index.html, policies.html) mein ye words dhundh kar badlein:
- YOUR_BUSINESS_NAME, YOUR_ADDRESS, YOUR_PHONE, YOUR_EMAIL
- products.json mein asli daam: "p" = bikri ka daam, "m" = kat'ta hua purana daam (MRP). Abhi wahan andaze ke daam hain.
- Naya product: images folder mein photo daalein aur products.json mein ek aur block jodein (id naya number).

## Step 3: Online daalein (free, Vercel par)
1. github.com par free account banayein, ek naya repository banayein, aur is folder ki saari files upload karein.
2. vercel.com par GitHub se login karein > Add New Project > apna repository chunein > Deploy.
3. Project > Settings > Environment Variables mein ye do jodein:
   - RAZORPAY_KEY_ID = aapka Key ID
   - RAZORPAY_KEY_SECRET = aapka Key Secret
4. Deployments mein Redeploy karein. Aapko ek link milega (kuch-naam.vercel.app).

## Step 4: Test karein (paisa nahi katega)
Test keys ke saath link kholkar order karein. Razorpay test card: 4111 1111 1111 1111, koi bhi aage ki expiry aur CVV. UPI ke liye test ID: success@razorpay. (Razorpay docs mein "test card details" bhi dekh sakte hain.)
Order Razorpay Dashboard > Transactions > Payments mein dikhega. Payment kholne par **Notes** mein customer ka naam, phone, poora address aur kapdon ki list milegi. Wahin se aap parcel bhejte hain.

## Step 5: Asli payment shuru karein
1. Razorpay mein account activate hone ke baad **Live keys** banayein.
2. Vercel mein dono Environment Variables ko live keys se badlein, phir Redeploy karein.
3. Apna domain (jaise kanchaliwali.in) Vercel > Settings > Domains mein jodein. Domain kisi registrar se kharidna padta hai.

## Ye bhi dhyan rakhein
- Orders ki list Razorpay Dashboard mein hi hai. Is website mein alag admin panel nahi hai. Order zyada hone par Shopify jaisa platform behtar ho sakta hai.
- Parcel aap khud bhejte hain (Shiprocket, India Post, Delhivery, etc.) aur customer ko tracking batate hain.
- Razorpay ki fees aur settlement ka time unki site par dekh lein.
- Policy pages ek saadha draft hain. Apne business ke hisaab se padh kar badlein. GST aur business registration ke liye apne CA se baat karein.
- Announcement bar ka text index.html mein hai. 5% discount ya free shipping badlein to products.json ke "config" ko bhi badlein.
