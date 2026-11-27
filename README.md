# Maths Adventure 🦉

Fun maths lessons and practice games for Grade 3 (Cambridge / IGCSE Stage 3), following the class workbook.
Live at **https://maths.tekworld.tech**

## What's inside
- 8 chapters: Numbers, Addition & Subtraction, Geometry, Multiplication & Division, Fractions, Measurements, Data Handling, Decimals
- **Learn**: illustrated lesson cards (with read-aloud)
- **Practise**: endless random questions at Easy / Medium / Hard, with hints and a step-by-step "Here's why" after every answer
- Daily Quiz, 60-second Speed Challenge, stars, coins, badges and a buddy shop
- Progress is saved in the browser (localStorage); parents can see accuracy per chapter in the Trophy Room

## Structure
```
site/                 static website (no build step)
  index.html
  css/style.css
  js/visuals.js       SVG drawings (blocks, clocks, charts, number lines…)
  js/questions.js     question generators for chapters 2–8 + answer checking
  js/lessons.js       chapter list + lesson cards for chapters 2–8
  js/ch1-numbers.js   Chapter 1 (Numbers up to 10,000): lessons, questions, explanations
  js/app.js           screens, quiz engine, rewards, sounds
deploy/
  deploy.sh           upload to the VPS and restart the container
  compose.yaml        nginx container (behind the existing Caddy proxy)
  nginx.conf
```

## Run locally
```
cd site && python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy
```
./deploy/deploy.sh
```
After changing JS/CSS, bump the `?v=` numbers in `site/index.html` so browsers fetch the new files.
