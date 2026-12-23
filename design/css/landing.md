# Landing page: CSS copied from Figma (1440 frame)

Pasted by the owner on 2026-12-23, kept as the source of truth for sizes. Compacted: the Figma comments "Inside auto layout / flex: none / order / flex-grow" were dropped, and every other value is as given. Positions (`top`, `left`) are from the top-left of the 1440 × 10245 frame. The owner's personal email in the footer line is replaced by `[studio email]` (a studio address replaces it).

## Page

```css
/* LANDING PAGE */ width: 1440px; height: 10245px; background: #FBF8EF;
```

## Header and hero (Frame 34715: column, align center, gap 26px; 1262×645 at left 89, top 44)

```css
/* Frame 34712 header row */ display: flex; justify-content: space-between; align-items: center; width: 1145px; height: 50px; gap: 664px;
/* Frame 34711 Menu button */ display: flex; justify-content: center; align-items: center; gap: 21px; width: 95px; height: 21px;
/* Menu */ font-family: 'Momo Trust Sans'; font-weight: 300; font-size: 16px; line-height: 21px; text-align: center; color: #000000;
/* Group: icon */ width: 30px; height: 8px;
/* Line 41 */ width: 30px; left: 65px; top: 6.5px; border: 1px solid #000000;
/* Line 42 */ width: 30px; left: 65px; top: 14.5px; border: 1px solid #000000;
/* Spark & Spice (logo) */ width: 171px; height: 50px; font-family: 'Monsieur La Doulaise'; font-weight: 400; font-size: 32px; line-height: 50px; text-align: center; color: #000000;
/* Frame 34719 Start your project */ display: flex; justify-content: center; align-items: center; padding: 12px 16px; gap: 10px; width: 167px; height: 46px; background: #090201;
/* Start your project */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 20px; line-height: 109.78%; /* 22px */ text-align: center; letter-spacing: -0.03em; color: #FFFFFF;

/* Frame 34714 hero card */ display: flex; flex-direction: column; align-items: flex-start; padding: 208px 262px 94px; gap: 10px; width: 1262px; height: 569px;
  background: linear-gradient(0deg, rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url(hero); border-radius: 24px; align-self: stretch;
/* Frame 34713 hero text box */ width: 738px; height: 267px;
/* Chic brands and websites, with a spark and a pinch of spice */ position: absolute; height: 152px; left: 0; right: 0; top: 0;
  font-family: 'Instrument Serif'; font-weight: 400; font-size: 69.2752px; line-height: 76px; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Signature brands and websites… */ width: 543px; height: 57px; left: 97.5px; top: 210px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 18px; line-height: 109.78%; /* 20px */ text-align: center; letter-spacing: -0.02em; text-transform: uppercase; color: #FBF8EF;
```

## Tagline banner (marquee)

```css
/* Frame 34729 */ display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; gap: 10px; width: 1262px; height: 57px; left: 89px; top: 714px; background: #A22127; border-radius: 16px;
/* text */ width: 1965px; height: 25px; font-family: 'Momo Trust Sans'; font-weight: 600; font-size: 20px; line-height: 124%; /* 25px */ text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* content */ FRACTIONAL, NOT DIMINISHED ✦ YOUR DESIGNER, MONTHLY ✦ SENIOR TASTE, NO FULL-TIME HIRE ✦ SCOPE IT, SHIP IT ✦ BUILT FOR B2B FOUNDERS ✦ PULL UP A CHAIR, DARLING ✦
```

## Intro statement

```css
/* Years of tasting… heading */ width: 859px; height: 228px; left: calc(50% - 859px/2 - 0.5px); top: 938px;
  font-family: 'Instrument Serif'; font-weight: 400; font-size: 69.2752px; line-height: 76px; text-align: center; letter-spacing: -0.02em; color: #0F0403;
/* skips */ width: 135px; height: 111px; left: 621px; top: 985px; font-family: 'Monsieur La Doulaise'; font-weight: 400; font-size: 101.126px; line-height: 109.78%; /* 111px */ text-align: center; letter-spacing: -0.02em; color: #000000;
/* You've built something… */ width: 595px; height: 100px; left: calc(50% - 595px/2 - 0.5px); top: 1217px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; /* 25px */ text-align: center; letter-spacing: -0.02em; color: #000000;
/* image 341 (lips) */ width: 159px; height: 159px; left: 968px; top: 859px; mix-blend-mode: darken;
/* image 342 (martini) */ width: 143px; height: 254px; left: 276.18px; top: 1038.77px; mix-blend-mode: darken; transform: rotate(6.45deg);
```

## Story letter

```css
/* image 300 (letter paper) */ width: 628px; height: 805px; left: 196px; top: 1473px; mix-blend-mode: darken;
/* Confession… letter text */ width: 392px; height: 484px; left: 294px; top: 1576px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 18px; line-height: 124%; /* 22px */ letter-spacing: -0.02em; color: #000000;
/* image 301 (signature) */ width: 174px; height: 231px; left: 271px; top: 2033px; mix-blend-mode: darken;
/* image 299 (polaroid) */ box-sizing: border-box; width: 516px; height: 688px; left: calc(50% - 516px/2 + 258px); top: 1530px; border: 10px solid #FFFFFF; transform: rotate(3.12deg);
/* download (9) (envelope) */ width: 310.14px; height: 551.18px; left: calc(50% - 310.14px/2 - 24.93px); top: 1888px; mix-blend-mode: darken; transform: rotate(-5.3deg);
/* Read more about my story */ width: 194.17px; height: 117px; left: 616.84px; top: 2093.77px;
  font-family: 'Newsreader'; font-weight: 400; font-size: 35.1385px; line-height: 109.78%; /* 39px */ text-align: center; letter-spacing: -0.02em; color: #000000; transform: rotate(-6.88deg);
```

## World of taste & spice (red section)

```css
/* Rectangle 145 */ width: 1440px; height: 1413px; left: 0; top: 2602px; background: #A22127;
/* image 302 (project 1) */ width: 352px; height: 528px; left: 196px; top: 2558px;
/* 1 6 (project 2) */ width: 235.47px; height: 294.34px; left: 622px; top: 2749px;
/* 3 1 (project 3) */ width: 325px; height: 406px; left: 923px; top: 2608px;
/* Frame 34716 1 (project 4) */ width: 359px; height: 552px; left: 150px; top: 3305px;
/* about-final 1 (project 5) */ width: 365px; height: 346px; left: 558px; top: 3441px;
/* Frame 34717 (project 6) */ width: 324px; height: 497.77px; left: 972px; top: 3321px;
/* A world of taste & spice */ width: 628px; height: 76px; left: calc(50% - 628px/2); top: 3119px;
  font-family: 'Instrument Serif'; font-weight: 400; font-size: 69.2752px; line-height: 76px; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* A taste of the brands… */ width: 570px; height: 75px; left: calc(50% - 570px/2); top: 3217px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; /* 25px */ text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
```

## Services

```css
/* image 303 */ width: 1440px; height: 690px; left: 0; top: 4015px; background: linear-gradient(0deg, rgba(0,0,0,0.41), rgba(0,0,0,0.41)), url(fabric);
/* SERVICES I OFFER */ width: 570px; height: 25px; left: calc(50% - 570px/2); top: 4121px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Brand & Website Design */ width: 715px; height: 103px; left: calc(50% - 715px/2 - 0.5px); top: 4217px;
  font-family: 'Instrument Serif'; font-weight: 400; font-size: 94.1197px; line-height: 103px; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* One signature package… */ width: 570px; height: 100px; left: calc(50% - 570px/2); top: 4361px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Frame 34719 See what's included */ box-sizing: border-box; display: flex; justify-content: center; align-items: center; padding: 16px; gap: 10px; width: 275px; height: 60px; left: calc(50% - 275px/2); top: 4528px; border: 1px solid #FAF9F4;
/* See what's included */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24px; line-height: 109.78%; /* 26px */ text-align: center; letter-spacing: -0.03em; text-transform: uppercase; color: #FFFFFF;
```

## Past projects (wine section)

```css
/* Rectangle 146 */ width: 1440px; height: 1278px; left: 0; top: 4705px; background: #450405;
/* PORTFOLIO OF */ width: 570px; height: 25px; left: calc(50% - 570px/2); top: 4824px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* past projects */ width: 258px; height: 100px; left: calc(50% - 258px/2); top: 4836px; font-family: 'Monsieur La Doulaise'; font-weight: 400; font-size: 81.0204px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FFFFFF;
/* image 304 (text card) */ width: 556px; height: 537px; left: 120px; top: 5045px; background: #FBF8EF;
/* Most small businesses… */ width: 414px; height: 232px; left: calc(50% - 414px/2 - 315px); top: 5156px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 144%; /* 29px */ text-align: center; letter-spacing: -0.02em; color: #450405;
/* Frame 34720 View full project */ box-sizing: border-box; display: flex; justify-content: center; align-items: center; padding: 16px; gap: 10px; width: 187px; height: 60px; left: calc(50% - 187px/2 - 314.5px); top: 5428px; border: 1px solid #450405;
/* View full project */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24px; line-height: 109.78%; text-align: center; letter-spacing: -0.03em; color: #450405;
/* 3 2 (project image) */ width: 554px; height: 537px; left: 719px; top: 5045px; background: linear-gradient(0deg, rgba(0,0,0,0.47), rgba(0,0,0,0.47)), url(project);
/* FLEUR & FOLLE */ width: 275px; height: 65px; left: calc(50% - 275px/2 + 189.5px); top: 5488px; font-family: 'Instrument Serif'; font-weight: 400; font-size: 52.693px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* about-final 2 (next card, cut off) */ width: 567px; height: 537px; left: 1316px; top: 5045px;
/* Every project starts with one question… */ width: 1045px; height: 50px; left: calc(50% - 1045px/2 - 0.5px); top: 5659px;
  font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Frame 34721 MY SPICY PORTFOLIO */ box-sizing: border-box; display: flex; justify-content: center; align-items: center; padding: 16px; gap: 10px; width: 253px; height: 60px; left: calc(50% - 253px/2 + 0.5px); top: 5754px; border: 1px solid #FBF8EF;
/* MY SPICY PORTFOLIO */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24px; line-height: 109.78%; text-align: center; letter-spacing: -0.03em; color: #FBF8EF;
```

## Method

```css
/* image 305 (cinema seats) */ width: 1440px; height: 852px; left: 0; top: 5983px; background: linear-gradient(0deg, rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url(seats);
/* Rectangle 147 (card) */ width: 1050px; height: 447px; left: calc(50% - 1050px/2); top: 6219px; background: url(paper texture), #698D7E; background-blend-mode: multiply, normal; border-radius: 24px;
/* Firefly (8) (wax seal) */ width: 130.23px; height: 146px; left: calc(50% - 130.23px/2 - 0.5px); top: 6146px;
/* The Spark & Spice method */ width: 538px; height: 76px; left: calc(50% - 538px/2); top: 6302.59px; font-family: 'Instrument Serif'; font-weight: 400; font-size: 61.3623px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FFFFFF;
/* Every project is served in three courses… */ width: 765px; height: 75px; left: calc(50% - 765px/2 - 0.5px); top: 6411px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Frame 34722 SEE HOW IT WORKS */ box-sizing: border-box; display: flex; justify-content: center; align-items: center; padding: 16px; gap: 10px; width: 240px; height: 60px; left: calc(50% - 240px/2 - 0.5px); top: 6533px; border: 1px solid #FBF8EF;
/* SEE HOW IT WORKS */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24px; line-height: 109.78%; text-align: center; letter-spacing: -0.03em; color: #FBF8EF;
```

## Testimonials

```css
/* CLIENT TESTIMONIALS */ width: 570px; height: 25px; left: calc(50% - 570px/2); top: 6955px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 20px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #000000;
/* hear it from them */ width: 505px; height: 96px; left: calc(50% - 505px/2 - 0.5px); top: 7006px; font-family: 'Instrument Serif'; font-weight: 400; font-size: 87.6945px; line-height: 96px; text-align: center; letter-spacing: -0.02em; color: #000000;
/* Group 427319218 (cards) */ width: 1137px; height: 493.15px; left: 151px; top: 7129px;
/* Rectangle 148 (left card) */ box-sizing: border-box; width: 360.08px; height: 460.3px; left: calc(50% - 360.08px/2 - 388.96px); top: 7161.81px; background: #FFFFFF; border: 1.77379px solid #1C0B09; border-radius: 180.04px 0 0 0;
/* Rectangle 149 (middle card) */ box-sizing: border-box; width: 359.81px; height: 460.56px; left: calc(50% - 359.81px/2 - 0.5px); top: 7161.59px; background: #FFFFFF; border: 1.77379px solid #1C0B09; border-radius: 0;
/* Rectangle 150 (right card) */ box-sizing: border-box; width: 360.08px; height: 460.3px; left: calc(50% - 360.08px/2 + 387.96px); top: 7161.81px; background: #FFFFFF; border: 1.77379px solid #1C0B09; border-radius: 0 180.04px 0 0;
/* image 306 / 309 / 310 (heart) */ width: 220.02px; height: 274.85px; top: 7129px; mix-blend-mode: darken; centred on each card (offsets -388.92px, -0.46px, +388px)
/* Name Surname */ width: 286.47px; height: 22px; top: 7315.25px; font-family: 'Momo Trust Sans'; font-weight: 600; font-size: 17.7379px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #131315;
/* Job Position */ width: 286.47px; height: 22px; top: 7350.72px; font-family: 'Momo Trust Sans'; font-weight: 300; font-size: 17.7379px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #131315;
/* Quote */ width: 286.47px; height: 154px; top: 7403.94px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 17.7379px; line-height: 124%; /* 22px */ text-align: center; letter-spacing: -0.02em; color: #131315;
```

## Where to, next?

```css
/* download (18) (zebra paper) */ width: 511px; height: 688px; left: 191.35px; top: 7863.1px; transform: rotate(-3deg);
/* image 311 (photo) */ box-sizing: border-box; width: 516px; height: 688px; left: calc(50% - 516px/2 - 218px); top: 7896px; border: 10px solid #FFFFFF;
/* Where to, next? */ width: 437px; height: 96px; left: calc(50% - 437px/2 + 278.5px); top: 7913px; font-family: 'Instrument Serif'; font-weight: 400; font-size: 87.6945px; line-height: 96px; text-align: center; letter-spacing: -0.02em; color: #000000;
/* Ready for a brand… */ width: 418px; height: 46px; left: calc(50% - 418px/2 + 280px); top: 8025px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 18.4867px; line-height: 124%; /* 23px */ letter-spacing: -0.02em; text-transform: uppercase; color: #131315;
/* Frame 34723 I WANT TO KNOW HOW IT WORKS */ display: flex; justify-content: center; align-items: center; padding: 21.2941px; gap: 13.31px; width: 518.59px; height: 77.59px; left: calc(50% - 518.59px/2 + 199.33px); top: 8218px; background: #450405;
/* Frame 34724 I WANT TO SEE YOUR WORK */ (same) width: 425.59px; height: 77.59px; left: calc(50% - 425.59px/2 + 110.79px); top: 8367px; background: #A22127;
/* Frame 34725 SIGN ME UP! LET'S DO THIS */ (same) width: 411.59px; height: 77.59px; left: calc(50% - 411.59px/2 + 186.79px); top: 8516px; background: #080200;
/* button text */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 31.9412px; line-height: 109.78%; /* 35px */ text-align: center; letter-spacing: -0.03em; color: #FBF8EF;
/* Have some questions?… I reply within 24 hours. */ width: 575px; height: 46px; left: calc(50% - 575px/2 - 0.5px); top: 8665px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 18.4867px; line-height: 124%; text-align: center; letter-spacing: -0.02em; text-decoration-line: underline; color: #450405;
```

## Newsletter

```css
/* Rectangle 151 (panel) */ width: 1050px; height: 389px; left: calc(50% - 1050px/2); top: 8830px; background: url(paper texture), #0D0503; background-blend-mode: multiply, normal; border-radius: 24px;
/* A little spice in your inbox. */ width: 515px; height: 76px; left: calc(50% - 515px/2 - 0.5px); top: 8882.59px; font-family: 'Instrument Serif'; font-weight: 400; font-size: 61.3623px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FFFFFF;
/* One email a week… */ width: 954px; height: 46px; left: calc(50% - 954px/2); top: 8987px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 18.4867px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* Frame 34726 (email field) */ box-sizing: border-box; display: flex; align-items: center; padding: 16.0848px; gap: 10.05px; width: 379.72px; height: 51.74px; left: calc(50% - 379.72px/2 - 82.14px); top: 9085px; border: 0.755363px solid #FBF8EF;
/* your email address... */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24.1272px; line-height: 109.78%; letter-spacing: -0.03em; color: #FBF8EF;
/* Frame 34727 (Subscribe) */ display: flex; align-items: center; padding: 16.0848px; gap: 10.05px; width: 145.17px; height: 52.12px; left: calc(50% - 145.17px/2 + 187.56px); top: 9085px; background: #FBF8EF;
/* SUBSCRIBE */ font-family: 'Libertinus Serif'; font-weight: 400; font-size: 24.1272px; line-height: 109.78%; text-align: center; letter-spacing: -0.03em; color: #0B0402;
```

## Heart divider and footer

```css
/* image 312 (heart) */ width: 229.31px; height: 286.45px; left: calc(50% - 229.31px/2 - 0.34px); top: 9219px; mix-blend-mode: darken;
/* Rectangle 152 (footer) */ width: 1438px; height: 774px; left: 2px; top: 9471px; background: #450405;
/* MENU */ width: 73px; height: 30px; right: 1274px; top: 9598px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 24px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #A22127;
/* Menu links (Portfolio, My story, Services | How it works, Blog, Contact) */ left: 93px | 281px; top: 9656px, 9715.59px, 9775.18px; height: 60px;
  font-family: 'Instrument Serif'; font-weight: 400; font-size: 48.0265px; line-height: 124%; letter-spacing: -0.02em; color: #FBF8EF;
/* LET'S CONNECT */ width: 186px; height: 30px; right: 123px; top: 9669px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 24px; line-height: 124%; letter-spacing: -0.02em; color: #FBF8EF;
/* Mood boards, makeovers… */ width: 337px; height: 40px; right: 123px; top: 9716px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 16px; line-height: 124%; text-align: right; letter-spacing: -0.02em; color: #FBF8EF;
/* image 313 / 314 / 315 (social icons) */ width: 54px; height: 54px; right: 255px / 189px / 123px; top: 9781px; border-radius: 8px;
/* SPARK & SPICE (two copies, offsets +6.2px and -5.5px) */ width: 1379px; height: 339px; top: 9835px; font-family: 'Instrument Serif'; font-style: italic; font-weight: 400; font-size: 273.272px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: rgba(162,33,39,0.16); mix-blend-mode: hard-light;
/* Spark & Spice (logo) */ width: 303px; height: 89px; left: calc(50% - 303px/2 - 0.5px); top: 9945px; font-family: 'Monsieur La Doulaise'; font-weight: 400; font-size: 56.96px; line-height: 89px; text-align: center; color: #FBF8EF;
/* Questions can be submitted at [studio email] */ width: 368px; height: 17px; left: calc(50% - 368px/2); top: 10127px; font-family: 'Momo Trust Sans'; font-weight: 400; font-size: 14px; line-height: 124%; text-align: center; letter-spacing: -0.02em; color: #FBF8EF;
/* © 2026 Spark & Spice | All rights reserved. Privacy Policy and Terms & Conditions */ width: 521px; height: 17px; left: calc(50% - 521px/2 + 0.5px); top: 10151px; (same text style)
```
