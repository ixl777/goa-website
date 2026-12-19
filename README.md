# GOA — Goal-Oriented Academy

არაოფიციალური საიტი თბილისის აკადემიისთვის **Goal-Oriented Academy (GOA)**. შექმნილია GOA-ს სტუდენტის მიერ, HTML-ით, CSS-ით და მცირე JavaScript-ით.

ინფორმაცია აღებულია GOA-ს საჯარო გვერდებიდან:
[Facebook](https://www.facebook.com/nika11keshelava),
[YouTube](https://www.youtube.com/@Goal_Oriented_Academy__GOA),
[Instagram](https://www.instagram.com/goal_oriented_academy__goa/).

## გვერდები

| ფაილი | გვერდი | რა არის |
|---|---|---|
| `index.html` | მთავარი | პიქსელური მთები დროშით, ციფრები, მიმართულებები, ბანაკი, ვიდეოები, „როგორ დავიწყო“ |
| `about.html` | ჩვენ შესახებ | მიდგომა, პრინციპები, გუნდი, ისტორია 2022 წლიდან |
| `courses.html` | მიმართულებები | 7 კურსი: თემები, ფორმატი, პირველი გაკვეთილის ბმული |
| `camp.html` | ბანაკი | ზამთრის ბანაკი ბაკურიანში, პროგრამა, ზაფხულის შედეგები |
| `videos.html` | ვიდეოები | 19 ვიდეო კატეგორიებად |
| `contact.html` | კონტაქტი | მისამართი, რუკა, რეგისტრაცია, ხშირი კითხვები |

## ფაილების სტრუქტურა

```
GOA website/
├── index.html        მთავარი გვერდი
├── about.html
├── courses.html
├── camp.html
├── videos.html
├── contact.html
├── css/
│   └── style.css     ერთი სტილის ფაილი ყველა გვერდისთვის
├── js/
│   └── script.js     მენიუ, ბანაკის დღეების მთვლელი, წელი footer-ში
└── img/
    ├── favicon.svg   პიქსელური ლოგო ჩანართისთვის
    ├── mountains.svg დიდი მთები მთავარ გვერდზე
    └── ridge.svg     დაბალი ბორცვები სხვა გვერდებზე
```

## როგორ გავხსნა

ბილდი არ სჭირდება: უბრალოდ გახსენი `index.html` ბრაუზერში.
შრიფტებს, YouTube-ის სურათებს და რუკას ინტერნეტი სჭირდება.

## როგორ შევცვალო

- **ფერები და შრიფტები** — `css/style.css`-ის დასაწყისში, `:root`-ში (`--green`, `--forest` და ა.შ.).
- **მენიუ და footer** — ყველა გვერდზე ერთნაირია. თუ ცვლი, შეცვალე ექვსივე HTML ფაილში.
- **ახალი ვიდეო** — `videos.html`-ში დააკოპირე ერთი `<li>...</li>` და შეცვალე ვიდეოს ID ორ ადგილას (ბმულში და სურათში).
- **ბანაკის თარიღი** — `index.html`-ში და `camp.html`-ში შეცვალე ტექსტი და `data-countdown="2027-01-04T09:00:00+04:00"`.

## ტექნოლოგიები

- HTML5, CSS3 (ცვლადები, Grid, Flexbox, `clip-path`), მცირე JavaScript.
- შრიფტები: [Noto Sans Georgian](https://fonts.google.com/noto/specimen/Noto+Sans+Georgian) და [Silkscreen](https://fonts.google.com/specimen/Silkscreen).
- ჰოსტინგი: Vercel.
