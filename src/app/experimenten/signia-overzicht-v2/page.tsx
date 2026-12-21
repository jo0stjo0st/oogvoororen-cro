"use client";
import {Fragment,useRef,useState} from "react";
import Link from "next/link";
import {ProductSiteHeader,ProductSiteFooter} from "@/components/product-site-shell";
import {CompactAppointmentForm} from "@/features/appointments/compact-form";
import Image from "next/image";
import {onEar} from "@/features/products/signia-max";

const models=[
{"slug":"signia-silk-chargego-ix-7","label":"Silk Charge&Go IX 7","family":"Silk Charge&Go IX","price":1945,"img":"https://cdn.oogvoororen.nl/WzPr6OpJpPm4UPAyjacLAKpOY2GOHmexs0qbujT0-400.webp","level":"7","rating":"9,7 / 91 reviews"},
{"slug":"signia-pure-chargego-max-3","label":"Pure Charge&Go MaX 3","family":"Pure Charge&Go MaX","price":1825,"img":"https://cdn.oogvoororen.nl/Hgr0M45eCYOo62zG81pZVOJuqau8wqi43LO5lQE5-400.webp","level":"3","rating":"9,8 / 6 reviews"},
{"slug":"signia-pure-chargego-max-7","label":"Pure Charge&Go MaX 7","family":"Pure Charge&Go MaX","price":2345,"img":"https://cdn.oogvoororen.nl/1t766DWUJ36OX5tuRmgai2Axie0nn8aEQNVke1zX-400.webp","level":"7","rating":"9,7 / 32 reviews"},
{"slug":"signia-silk-chargego-ix-3","label":"Silk Charge&Go IX 3","family":"Silk Charge&Go IX","price":1645,"img":"https://cdn.oogvoororen.nl/IqxhIsf4uSxH3aGBlwqGTY0X11uvidAP8UV9yhrE-400.webp","level":"3","rating":"9,0 / 1 reviews"},
{"slug":"signia-active-mini-ix-7-oplaadbaar","label":"Active Mini IX 7","family":"Active Mini IX","price":2095,"img":"https://cdn.oogvoororen.nl/vWmsvYqsbl9iA2s2nYLKPBuZqtEiTetaF2FYBK7Y-400.webp","level":"7","rating":"10,0 / 5 reviews"},
{"slug":"signia-pure-chargego-max-5","label":"Pure Charge&Go MaX 5","family":"Pure Charge&Go MaX","price":2145,"img":"https://cdn.oogvoororen.nl/OwDv8bw1esEvuek1p3X15KtTosS21HmKafeIsiEk-400.webp","level":"5","rating":"10,0 / 4 reviews"},
{"slug":"signia-motion-chargego-m-ix-7-oplaadbaar","label":"Motion Charge&Go M IX 7","family":"Motion Charge&Go M IX","price":2145,"img":"https://cdn.oogvoororen.nl/5kh2lbMUYmVJNbXe9SLKq6bxZrNUv3y4LbzepxAD-400.webp","level":"7","rating":""},
{"slug":"signia-insio-chargego-cic-ix-7-oplaadbaar","label":"Insio Charge&Go CIC IX 7","family":"Insio Charge&Go CIC IX","price":2175,"img":"https://cdn.oogvoororen.nl/M66wvGoOT5teqElhANouiJQp7rDbk0dJsjhT8L7y-400.webp","level":"7","rating":"9,0 / 1 reviews"},
{"slug":"signia-motion-chargego-p-ix-7-oplaadbaar","label":"Motion Charge&Go P IX 7","family":"Motion Charge&Go P IX","price":2145,"img":"https://cdn.oogvoororen.nl/tkMzCpHPxj5YL1Qx1gj6KguHpoehEPd2VYQGj7i0-400.webp","level":"7","rating":""},
{"slug":"signia-active-mini-ix-1-oplaadbaar","label":"Active Mini IX 1","family":"Active Mini IX","price":1495,"img":"https://cdn.oogvoororen.nl/9913-twHjSs39GsYO29jm4eqSo1wwTzqPJM9ELigKPRdU-400.webp","level":"1","rating":""},
{"slug":"signia-pure-chargego-bct-ix-7","label":"Pure Charge&Go BCT IX 7","family":"Pure Charge&Go BCT IX","price":2175,"img":"https://cdn.oogvoororen.nl/T3DLunSwXPSJSjbGxuN5DcdvgsEvyeIBGXqqvvUH-400.webp","level":"7","rating":"9,7 / 51 reviews"},
{"slug":"signia-motion-chargego-sp-ix-7-oplaadbaar","label":"Motion Charge&Go SP IX 7","family":"Motion Charge&Go SP IX","price":2145,"img":"https://cdn.oogvoororen.nl/fnqa7u7zA0DhB8wCM6RZ5nOMk2zTJTHWSFlhZPnA-400.webp","level":"7","rating":"10,0 / 1 reviews"},
{"slug":"signia-motion-chargego-m-ix-3-oplaadbaar","label":"Motion Charge&Go M IX 3","family":"Motion Charge&Go M IX","price":1625,"img":"https://cdn.oogvoororen.nl/O9dBbOM4OS0BtB7ssSG3xDgLqYxN4cLYQNk58Yv5-400.webp","level":"3","rating":""},
{"slug":"signia-styletto-ix-7-oplaadbaar","label":"Styletto IX 7","family":"Styletto IX","price":2145,"img":"https://cdn.oogvoororen.nl/KMBsv16aUPFqdsRmGwpjzSLLWGpVzcdBEhZugSxo-400.webp","level":"7","rating":"9,9 / 13 reviews"},
{"slug":"signia-insio-ix-7-iic","label":"Insio IX 7 - IIC","family":"Insio IX IIC","price":2095,"img":"https://cdn.oogvoororen.nl/VSJBlKuYlJ0wlARVdxFn46Vuqc74dcrZD3AOI91F-400.webp","level":"7","rating":""},
{"slug":"signia-pure-chargego-bct-ix-3","label":"Pure Charge&Go BCT IX 3","family":"Pure Charge&Go BCT IX","price":1670,"img":"https://cdn.oogvoororen.nl/UYOfOQltCl7IHh2GoCWCPl6olZLTjB8NVL6UrvpN-400.webp","level":"3","rating":"9,9 / 7 reviews"},
{"slug":"signia-pure-chargego-t-ix-5","label":"Pure Charge&Go T IX 5","family":"Pure Charge&Go T IX","price":1975,"img":"https://cdn.oogvoororen.nl/7SDn7nKEdxsygOjE09fjqPRA05wgS2MemcQatjok-400.webp","level":"5","rating":"9,5 / 1 reviews"},
{"slug":"signia-pure-chargego-ix-3","label":"Pure Charge&Go IX 3","family":"Pure Charge&Go IX","price":1625,"img":"https://cdn.oogvoororen.nl/9l0eDcQzdqL6FTr5Ol3ftYcvCQhbqHFH12fxOfJ7-400.webp","level":"3","rating":"9,9 / 7 reviews"},
{"slug":"signia-pure-chargego-ix-7","label":"Pure Charge&Go IX 7","family":"Pure Charge&Go IX","price":2145,"img":"https://cdn.oogvoororen.nl/5asHdSxTg14AhFurC1F6BPlgaXxVqHNTpSocKC7M-400.webp","level":"7","rating":"9,7 / 51 reviews"},
{"slug":"signia-active-pro-ix-oplaadbaar","label":"Active Pro IX","family":"Active Pro IX","price":1995,"img":"https://cdn.oogvoororen.nl/8iC0Ovi52lXFRYdtVd2TuxMPeeY0pYkJHNxq1TcS-400.webp","level":"","rating":"10,0 / 5 reviews"},
{"slug":"signia-insio-chargeengo-ax-7","label":"Insio Charge&Go AX 7","family":"Insio Charge&Go AX","price":2145,"img":"https://cdn.oogvoororen.nl/krQFkq0zWPQu23iKtLX4vnmp3XTm84O0bqWi5El4-400.webp","level":"7","rating":"9,3 / 5 reviews"},
{"slug":"signia-pure-chargego-ix-5","label":"Pure Charge&Go IX 5","family":"Pure Charge&Go IX","price":1945,"img":"https://cdn.oogvoororen.nl/IkYx6sGU7mojrDZ7q6mYXSH5LD3mCdsuKJ95a5oA-400.webp","level":"5","rating":"10,0 / 4 reviews"},
{"slug":"signia-pure-chargego-t-ix-7","label":"Pure Charge&Go T IX 7","family":"Pure Charge&Go T IX","price":2175,"img":"https://cdn.oogvoororen.nl/ctMzqnJdPoLmrMXoWUQo3QPhlfnADJERpg0uNF5v-400.webp","level":"7","rating":"9,7 / 27 reviews"},
{"slug":"signia-silk-chargego-ix-5","label":"Silk Charge&Go IX 5","family":"Silk Charge&Go IX","price":1745,"img":"https://cdn.oogvoororen.nl/220r2kBj8PUfcBUXGPHZai0sinP8u8XJEZeedTtI-400.webp","level":"5","rating":"9,9 / 6 reviews"},
{"slug":"signia-active-mini-ix-5-oplaadbaar","label":"Active Mini IX 5","family":"Active Mini IX","price":1945,"img":"https://cdn.oogvoororen.nl/ZcrRL6ZYvM5mIDgbTSOEogpSIHGZcdVXe477xYoL-400.webp","level":"5","rating":""},
{"slug":"signia-pure-chargego-t-ix-3","label":"Pure Charge&Go T IX 3","family":"Pure Charge&Go T IX","price":1655,"img":"https://cdn.oogvoororen.nl/HTTAOUS3HdyrZyLj7QFfMHm4xtKDgUT0Z84pEVkZ-400.webp","level":"3","rating":"10,0 / 2 reviews"},
{"slug":"signia-styletto-ix-5-oplaadbaar","label":"Styletto IX 5","family":"Styletto IX","price":1945,"img":"https://cdn.oogvoororen.nl/v80YDMuyIDY9yvayCDlIiPJ3AH4CEmnHDvsXdVns-400.webp","level":"5","rating":""},
{"slug":"signia-insio-ix-3-iic","label":"Insio IX 3 - IIC","family":"Insio IX IIC","price":1795,"img":"https://cdn.oogvoororen.nl/9067-9066-VSJBlKuYlJ0wlARVdxFn46Vuqc74dcrZD3AOI91F-400.webp","level":"3","rating":""},
{"slug":"signia-styletto-ix-3-oplaadbaar","label":"Styletto IX 3","family":"Styletto IX","price":1625,"img":"https://cdn.oogvoororen.nl/rIj6jqRiYkjhngAHKRclXefEB42N9B22pEQpF2d3-400.webp","level":"3","rating":"9,7 / 3 reviews"},
{"slug":"signia-insio-ix-7-cic","label":"Insio IX 7 - CIC","family":"Insio IX CIC","price":2095,"img":"https://cdn.oogvoororen.nl/eU7ZwluxD3bLb4A2yFai6ekaUXB0KBK8V5DGtEYn-400.webp","level":"7","rating":"10,0 / 3 reviews"},
{"slug":"signia-insio-ix-5-cic","label":"Insio IX 5 - CIC","family":"Insio IX CIC","price":1975,"img":"https://cdn.oogvoororen.nl/9064-eU7ZwluxD3bLb4A2yFai6ekaUXB0KBK8V5DGtEYn-400.webp","level":"5","rating":""},
{"slug":"signia-insio-ix-3-cic","label":"Insio IX 3 - CIC","family":"Insio IX CIC","price":1795,"img":"https://cdn.oogvoororen.nl/9065-9064-eU7ZwluxD3bLb4A2yFai6ekaUXB0KBK8V5DGtEYn-400.webp","level":"3","rating":""},
{"slug":"signia-insio-ix-5-iic","label":"Insio IX 5 - IIC","family":"Insio IX IIC","price":1975,"img":"https://cdn.oogvoororen.nl/9066-VSJBlKuYlJ0wlARVdxFn46Vuqc74dcrZD3AOI91F-400.webp","level":"5","rating":""},
{"slug":"signia-active-ix-oplaadbaar","label":"Active IX","family":"Active IX","price":1545,"img":"https://cdn.oogvoororen.nl/i9FpNEQ2bJbHG3mTwfJ3DHg4NsTPWY1E4uga7diD-400.webp","level":"","rating":""},
{"slug":"signia-pure-chargego-bct-ix-5","label":"Pure Charge&Go BCT IX 5","family":"Pure Charge&Go BCT IX","price":1975,"img":"https://cdn.oogvoororen.nl/zGVBObXIn24juQ9sPT2U6ZBcewWyqaOVmHAvDcjA-400.webp","level":"5","rating":"10,0 / 4 reviews"},
{"slug":"signia-motion-chargego-m-ix-5-oplaadbaar","label":"Motion Charge&Go M IX 5","family":"Motion Charge&Go M IX","price":1945,"img":"https://cdn.oogvoororen.nl/eKF6QLIk2rfYhGIVBrgiOGia0G8ncmhPObeCFgJQ-400.webp","level":"5","rating":""},
{"slug":"signia-motion-chargego-p-ix-5-oplaadbaar","label":"Motion Charge&Go P IX 5","family":"Motion Charge&Go P IX","price":1945,"img":"https://cdn.oogvoororen.nl/1nqBFTy0qtdacGeVZ5Z6zURvxgZRokzcuJChv8in-400.webp","level":"5","rating":""},
{"slug":"signia-motion-chargego-p-ix-3-oplaadbaar","label":"Motion Charge&Go P IX 3","family":"Motion Charge&Go P IX","price":1625,"img":"https://cdn.oogvoororen.nl/bXW0dOdS1BZNIvcb95mVk6wVphdcT2FYMSfmiyms-400.webp","level":"3","rating":"9,5 / 2 reviews"},
{"slug":"signia-motion-chargego-sp-ix-5-oplaadbaar","label":"Motion Charge&Go SP IX 5","family":"Motion Charge&Go SP IX","price":1945,"img":"https://cdn.oogvoororen.nl/LofUlotJ8fsbXC0eexkj9jpYo3aKIjj1x1uGaTL5-400.webp","level":"5","rating":""},
{"slug":"signia-motion-chargego-sp-ix-3-oplaadbaar","label":"Motion Charge&Go SP IX 3","family":"Motion Charge&Go SP IX","price":1625,"img":"https://cdn.oogvoororen.nl/5T1ZJ1bSRvQfezZfmoXgUDFJdmK0Pin2bpyj9qwT-400.webp","level":"3","rating":""},
{"slug":"signia-insio-chargego-cic-ix-5-oplaadbaar","label":"Insio Charge&Go CIC IX 5","family":"Insio Charge&Go CIC IX","price":1975,"img":"https://cdn.oogvoororen.nl/oaaMa8POA3U2ajGnptgrIzcCEQgHfJzlKJ9e99qn-400.webp","level":"5","rating":""},
{"slug":"signia-insio-chargego-cic-ix-3-oplaadbaar","label":"Insio Charge&Go CIC IX 3","family":"Insio Charge&Go CIC IX","price":1670,"img":"https://cdn.oogvoororen.nl/FP2Cif8wYhin9pqfjjyHvKn5imw5SNz2qxL0fkgE-400.webp","level":"3","rating":""},
{"slug":"signia-active-mini-ix-3-oplaadbaar","label":"Active Mini IX 3","family":"Active Mini IX","price":1795,"img":"https://cdn.oogvoororen.nl/twHjSs39GsYO29jm4eqSo1wwTzqPJM9ELigKPRdU-400.webp","level":"3","rating":""},
{"slug":"signia-active-mini-ix-2-oplaadbaar","label":"Active Mini IX 2","family":"Active Mini IX","price":1595,"img":"https://cdn.oogvoororen.nl/9912-twHjSs39GsYO29jm4eqSo1wwTzqPJM9ELigKPRdU-400.webp","level":"2","rating":""},
{"slug":"signia-insio-chargeengo-ax-5","label":"Insio Charge&Go AX 5","family":"Insio Charge&Go AX","price":1995,"img":"https://cdn.oogvoororen.nl/eOOs76XPvdHw2LGLRFVGwRuSwKcAS4GJ1pWdX71r-400.webp","level":"5","rating":""},
{"slug":"signia-insio-chargeengo-ax-3","label":"Insio Charge&Go AX 3","family":"Insio Charge&Go AX","price":1875,"img":"https://cdn.oogvoororen.nl/Av8AZkSK06qoVu3oJqYLNmUIw47M9yr1uzOL9OcJ-400.webp","level":"3","rating":""}
];
const sheet=`
.sg{color:#193d34;font-size:18px;line-height:1.55;padding-bottom:80px}
.sg nav{font-size:16px;margin:8px 0;color:#536861}.sg nav a,.sg-row a{color:#00634c;text-decoration:underline;text-underline-offset:4px}
.sg h1,.sg h2,.sg h3{line-height:1.16;letter-spacing:-.035em;font-weight:750;margin:0;text-wrap:balance}
.sg h1{font-size:clamp(34px,4vw,52px)}.sg h2{font-size:clamp(26px,2.4vw,34px)}.sg h3{font-size:25px;margin-top:6px}
.sg p{margin:12px 0;font-size:18px;line-height:1.55}
.sg-top,.sg-help{display:grid;grid-template-columns:1fr 240px;border-radius:26px;overflow:hidden;background:#e8f4ee;align-items:stretch}
.sg-help>div{padding:clamp(24px,3vw,44px);align-self:center}
.sg-help>img{width:100%;height:100%;min-height:0;max-height:345px;object-fit:cover}
.sg-promises,.sg-tools,.sg-count,.sg-options,.sg-bar>div{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.sg-promises{margin:14px 0 22px;font-size:17px;gap:6px 22px}
.sg-promises span:before{content:"✓";color:#00684f;font-weight:800;margin-right:8px}
.sg button,.sg summary,.sg label,.sg select{cursor:pointer}
.sg .sg-action,.sg .sg-link,.sg-more{display:inline-flex;justify-content:center;align-items:center;min-height:52px;padding:12px 22px;background:#ffa844;color:#182f25;border-radius:13px;font-weight:750;text-decoration:none}
.sg .sg-action:hover{background:#ffbc69}.sg-faq{margin:40px 0}
.sg-types,.sg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:20px 0}
.sg-types button{display:flex;align-items:center;gap:12px;background:white;border-radius:16px;border:1px solid #cadbd4;padding:12px;font-weight:700;text-align:left;line-height:1.3}
.sg-types img,.sg-types svg{width:clamp(42px,4vw,62px);height:60px;object-fit:contain;mix-blend-mode:multiply;flex:none}
.sg small{display:block;color:#506960;font-size:16px;font-weight:500;line-height:1.45}
.sg-types button[aria-pressed=true]{background:#e8f6f0;box-shadow:inset 0 0 0 1px #007458;border-color:#007458}
.sg-tools{justify-content:space-between;padding:15px 0;border-bottom:1px solid #dae7e0}
.sg-tools input[type=search],.sg-tools select{background:white;border:1px solid #aebfb7;border-radius:12px;padding:11px 14px;max-width:100%;font-size:17px;color:#183a31}
.sg-tools input[type=search]{width:34%}.sg label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:17px}
.sg input[type=checkbox]{width:21px;height:21px;accent-color:#006c52}
.sg-count{justify-content:space-between;margin:16px 0;font-size:16px}
.sg-count button,.sg-bar button:first-of-type{text-decoration:underline;text-underline-offset:4px;min-height:44px}
.sg-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.sg article{border:1px solid #dce7e1;border-radius:22px;display:flex;flex-direction:column;overflow:hidden;background:white}
.sg-photo{background:radial-gradient(white,#f2f7f4);display:grid;place-items:center}
.sg-photo img{width:100%;height:194px;object-fit:contain;mix-blend-mode:multiply}
.sg-data{display:flex;flex-direction:column;align-items:stretch;flex:1;padding:16px 20px 10px}
.sg-data p{color:#40554e;flex:1}
.sg-options{gap:6px;margin:6px 0;font-size:16px}
.sg-options button{height:44px;min-width:40px;border:1px solid #bed3c9;border-radius:11px;font-weight:bold}
.sg-options button[aria-pressed=true],.sg .sg-link{background:#00684f;color:white}
.sg .sg-link:hover{background:#004d3b}.sg-data label{justify-content:center;margin-top:5px}
.sg-cost{margin:12px 0 16px}.sg-cost strong{font-size:28px}.sg-cost small:last-child{color:#066249}
.sg-help{grid-column:1/-1;grid-template-columns:1fr 1.65fr;margin:10px 0}.sg-more{display:flex;margin:24px auto;background:#e6f4ee}
.sg-faq details{border-bottom:1px solid #dce7e1;padding:18px 0}.sg-faq summary{font-weight:650}
.sg-bar{position:fixed;inset:auto 0 0;background:#103e34;color:white;padding:10px 0 calc(10px + env(safe-area-inset-bottom));z-index:90}
.sg-bar>div{justify-content:center;gap:22px}.sg dialog{margin:auto;border-radius:20px;width:min(680px,95vw);padding:22px;max-height:88dvh;color:#173c32;background:white}
.sg dialog::backdrop{background:#082c2380}.sg-row{display:flex;align-items:center;gap:12px;border-top:1px solid #dce7e1;padding:16px 0}.sg-row img{width:74px}.sg-row div{flex:1}.sg-row p{font-size:16px;margin:5px 0}.sg-row button{font-size:26px;width:44px}
.sg :focus-visible{outline:3px solid #1977ba;outline-offset:3px}
@media(max-width:1020px){.sg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sg-tools input[type=search]{width:100%}}
.sg-top>div{padding:18px 28px;align-self:center}
.sg-top h1{font-size:clamp(30px,3vw,40px)}
.sg-top p{margin:5px 0}
.sg-top>img{width:100%;height:100%;max-height:174px;object-fit:cover;object-position:50% 46%}
.sg-promises{margin:6px 0 0}
.sg-types{margin:16px 0 0}
.sg-types button{padding:5px 18px;justify-content:center}
.sg-types small{display:inline;margin-left:10px}
.sg-types img,.sg-types svg{height:46px;width:46px}
.sg-tools{padding:12px 0}
.sg-tools select{width:auto;min-width:0;padding-right:28px}
.sg-tools input,.sg label input,.sg-tools select,.sg label{margin:0}
.sg .sg-data label input{min-height:0;padding:0}
.sg-grid>p{grid-column:1/-1}
.sg .sg-tools input[type=checkbox]{min-height:0;padding:0}
.sg article .sg-link{align-self:stretch}
.sg .sg-data label{font-weight:500}
@media(min-width:931px){.sg-tools input[type=search]{width:32%}}
.sg>.wide #modellen>.sg-count{margin:8px 0}
.sg-grid{margin:8px 0 20px}
.sg-toggle{display:none}
.sg h3 a{color:inherit;text-decoration:none}
.sg h3 a:hover{text-decoration:underline}
@media(max-width:930px){
 .sg-types small{display:block;margin:0}
 .sg-types button{padding:6px;font-size:16px}
 .sg-top{grid-template-columns:1fr 180px}
 .sg-top>img{max-height:none;min-height:0}
 .sg-top>div{padding:14px 18px}
}
@media(max-width:700px){
.sg>.wide{width:calc(100% - 32px)}
.sg-top,.sg-help,.sg-grid{grid-template-columns:1fr}
.sg-top{background:none;display:block;border-radius:0}
.sg-top>img,.sg-top .sg-promises{display:none}
.sg-top>div{padding:0}
.sg-top p{font-size:16px;line-height:1.35;margin:5px 0 12px}
.sg-top h1{font-size:clamp(25px,6.8vw,32px)}
.sg nav{font-size:14px;margin:6px 0 12px}
.sg-help>img{height:180px}.sg-help>div{padding:22px}.sg-help .sg-action{width:100%}
.sg-types{gap:6px;margin:8px 0}
.sg-types button{flex-direction:column;justify-content:flex-start;gap:2px;text-align:center;padding:6px 2px;font-size:15px;line-height:1.25;border-radius:12px}
.sg-types small{display:none}.sg-types img,.sg-types svg{height:34px;width:40px}
.sg-toggle{display:block;width:100%;background:#eef6f2;color:#095a47;min-height:44px;border-radius:10px;font-weight:650;font-size:16px}
.sg-tools[data-expanded=false]{display:none}
.sg-tools{gap:4px;padding-top:8px}.sg-tools select{width:100%}
.sg-grid{gap:0}
.sg article{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr);align-content:start;column-gap:14px;row-gap:7px;border:0;border-top:1px solid #d6e2dc;border-radius:0;padding:16px 0;overflow:visible}
.sg-data{display:contents}
.sg-photo{grid-area:1/1/5/2;align-self:start;border-radius:14px;overflow:hidden}
.sg-photo img{width:100%;height:auto;aspect-ratio:4/5}
.sg-data>small{grid-area:1/2;font-size:14px}
.sg-data h3{grid-area:2/2;margin:0;font-size:21px;overflow-wrap:anywhere}
.sg-data p{grid-area:3/2;margin:0;font-size:16px;line-height:1.4}
.sg-cost{grid-area:4/2;margin:0;font-size:15px}
.sg-cost strong{font-size:24px}
.sg-cost .sg-selected{display:none}
.sg-cost small{font-size:15px}
.sg-options{grid-column:1/-1;justify-content:flex-start;margin:3px 0;gap:7px}
.sg-options button{min-width:0;width:44px;flex-shrink:1}
.sg-options span{width:30%;flex-shrink:1;text-align:center}
.sg .sg-data label{grid-area:6/1;margin:0;gap:4px;font-size:14px;flex-direction:column;line-height:1.15}
.sg .sg-data .sg-link{grid-area:6/2;min-height:48px;font-size:17px;padding:8px}
.sg-help{margin:10px 0 22px}
.sg-bar>div{gap:10px;width:96%;font-size:15px}.sg-bar .sg-action{padding:9px;min-height:46px}.sg-row img{display:none}

.sg .sg-mobile{display:flex;position:sticky;bottom:10px;z-index:5;width:fit-content;margin:0 auto;padding:10px 20px;align-items:center;min-height:48px;border-radius:32px;background:#103e34;color:white;box-shadow:0 4px 16px #17372b33}
}
@media(min-width:701px){.sg-mobile{display:none}}
`;
type Model=typeof models[number];
const eur=(n:number)=>"€ "+new Intl.NumberFormat("nl-NL").format(n);
const link=(d:Model)=>"https://oogvoororen.be/hoorapparaat/"+d.slug;
const typeOf=(d:Model)=>/^(Silk|Insio|Active)/.test(d.family)?2:1;
const rechargeable=(d:Model)=>!d.family.startsWith("Insio IX");
const types=["Alle modellen","Achter het oor","In het oor"];
const descriptions:Record<string,string>={
 "Pure Charge&Go MaX 3":"Helpt bij groepsgesprekken en dempt plotselinge geluiden.",
 "Pure Charge&Go MaX 5":"Voor wisselende sprekers, met een apart luisterprogramma voor ruimtes met veel galm.",
 "Pure Charge&Go MaX 7":"De meeste ondersteuning binnen MaX voor groepsgesprekken, met automatische galmreductie.",
 "Pure Charge&Go MaX":"Voor wie gesprekken wil volgen aan een drukke tafel met wisselende sprekers.",
 "Silk Charge&Go IX":"Compact in de gehoorgang, met een zacht dopje in uw maat.",
 "Active Mini IX":"Kleine oordopjes met de uitstraling van draadloze oortjes.",
 "Pure Charge&Go T IX":"Met ringleiding voor bijvoorbeeld het theater of een kerk.",
 "Pure Charge&Go BCT IX":"Voor wie rechtstreeks wil bellen en muziek wil streamen via Bluetooth Classic.",
 "Pure Charge&Go IX":"Een kleine behuizing achter het oor, met de luidspreker in uw oor.",
 "Insio IX IIC":"Op maat gemaakt en diep in de gehoorgang gedragen.",
 "Insio IX CIC":"Een klein toestel op maat met een verwisselbare batterij.",
 "Insio Charge&Go CIC IX":"Een oplaadbaar toestel op maat dat in uw gehoorgang past.",
 "Insio Charge&Go AX":"Oplaadbaar en op maat gemaakt, zonder behuizing achter uw oor.",
 "Styletto IX":"Een slank, langwerpig model dat achter uw oor valt.",
 "Motion Charge&Go M IX":"Een compact achter-het-oor-model met een slangetje naar het oor.",
 "Motion Charge&Go P IX":"Een krachtig model voor wie meer versterking nodig heeft.",
 "Motion Charge&Go SP IX":"De krachtigste Motion-uitvoering voor wie veel versterking nodig heeft."
};
const explain=(d:Model)=>descriptions[d.label]??descriptions[d.family]??"Een oplaadbaar hoorapparaat in de vorm van een draadloos oortje.";
const families=[...new Set(["Pure Charge&Go MaX","Silk Charge&Go IX","Active Mini IX","Pure Charge&Go IX",...models.map(d=>d.family)])];
const compact=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
const priceFloor=Math.min(...models.map(d=>d.price));
const categoryPhotos=[2,2,0];
const crosText="Een CROS-zender stuurt geluid van de ene kant naar een hoorapparaat aan uw andere oor. Uw audioloog kan dit met u bespreken als u aan één kant nauwelijks of niets hoort. Welk type zender past, hangt af van het hoorapparaat aan uw andere oor.";
const faqItems=[["Wat is het verschil tussen Signia Silk en Pure?","Signia Silk is een compact in-het-oor-model. Pure is een toestel met een behuizing achter het oor en een luidspreker in het oor. Welk type geschikt is, hangt af van uw gehoor en voorkeuren."],["Zijn Signia hoorapparaten oplaadbaar?","Veel Signia-modellen zijn oplaadbaar, maar er zijn ook uitvoeringen met vervangbare batterijen. Gebruik het filter om oplaadbare toestellen te bekijken."],["Kan ik een Signia-hoorapparaat eerst proberen?","U kunt uw hoorapparaat 60 dagen vrijblijvend proberen. Een audioloog kan uitleggen hoe het proberen en aanpassen verloopt."],["Hoe kies ik tussen verschillende Signia-techniekniveaus?","Een hoger techniekniveau biedt doorgaans meer mogelijkheden voor complexe luisteromgevingen. Het is verstandig dit af te stemmen op uw gehoor en dagelijkse gebruik."],["Kan ik hulp krijgen bij het kiezen?","Ja. U kunt online een afspraak aanvragen. De afsprakenmedewerker neemt contact met u op om de afspraak te bespreken."]];

export default function Selection(){
 const [kind,setKind]=useState(0),[power,setPower]=useState(false),[search,setSearch]=useState(""),[sort,setSort]=useState("default");
 const [picked,setPicked]=useState<Record<string,string>>({}),[compare,setCompare]=useState<Model[]>([]),[more,setMore]=useState(false);
 const [filters,setFilters]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const reset=()=>{setKind(0);setSearch("");setPower(false);setMore(false)};
 const matched=models.filter(d=>(!power||rechargeable(d))&&search.trim().toLowerCase().split(/\s+/).every(w=>compact("Signia "+d.label).includes(compact(w))));
 function groups(k:number){
  return families.map(f=>matched.filter(d=>d.family===f&&(!k||typeOf(d)===k)).sort((a,b)=>a.price-b.price)).filter(g=>g.length);
 }
 const rows=groups(kind);
 if(sort!=="default")rows.sort((a,b)=>sort==="az"?a[0].family.localeCompare(b[0].family):(sort==="low"?1:-1)*(a[0].price-b[0].price));
 const toggle=(d:Model)=>setCompare(old=>old.some(x=>x.slug===d.slug)?old.filter(x=>x.slug!==d.slug):old.length<3?[...old,d]:old);
 const chosen=compare.map(d=>d.label).join(", ");
 const help=<aside className="sg-help"><Image src="/images/audicien-aan-huis/advies-aan-huis.webp" alt="Persoonlijk advies bij u thuis" width={760} height={510}/><div><h2>Twijfelt u tussen twee modellen?</h2><p>Onze audioloog helpt u vergelijken. In Berchem, in één van onze 16 andere hoorcentra of gewoon bij u thuis.</p><a className="sg-action" href="#afspraak">Maak een afspraak →</a></div></aside>;
 return <><ProductSiteHeader hideBreadcrumb productName="Signia"/><main id="main-content" className="sg">
 <style>{sheet}</style>
 <div className="wide">
 <nav aria-label="Kruimelpad"><Link href="/experimenten/hoorapparaten-overzicht">Hoorapparaten</Link>　›　Signia</nav>
 <section className="sg-top">
 <div><h1>Signia hoorapparaten</h1>
 <p>Vanaf <strong>{eur(priceFloor)}</strong> per toestel, vóór tegemoetkoming.</p>
 <div className="sg-promises"><span>60 dagen vrijblijvend proberen</span><span>5 jaar garantie</span></div>
 </div>
 <Image src={onEar} unoptimized priority alt="Zo zit de Signia Pure MaX achter het oor" width={800} height={800}/>
 </section>
 <section id="modellen" aria-label="Kies een hoorapparaat">

 <div className="sg-types" role="group" aria-label="Draagwijze">{types.map((t,i)=><button key={t} aria-pressed={kind===i} onClick={()=>{setKind(i);setMore(false)}}>
 {i===0?<svg width="42" height="42" viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">{[4,23].flatMap(x=>[4,23].map(y=><rect key={x+":"+y} x={x} y={y} width="14" height="14" rx="4"/>))}</svg>:<Image unoptimized src={models[categoryPhotos[i]].img} alt="" width={68} height={68}/>}
 <span>{t}<small>{groups(i).length} {groups(i).length===1?"serie":"series"}</small></span></button>)}</div>
 <button type="button" className="sg-toggle" aria-expanded={filters} aria-controls="sg-tools" onClick={()=>setFilters(!filters)}>Zoeken, filteren en sorteren {filters?"−":"+"}</button>
 <div id="sg-tools" className="sg-tools" data-expanded={filters}>
 <input aria-label="Zoek een model" placeholder="Zoek bijv. Silk of MaX 7" type="search" value={search} onChange={e=>{setSearch(e.target.value);setMore(false)}}/>
 <label><input type="checkbox" checked={power} onChange={e=>{setPower(e.target.checked);setMore(false)}}/> Alleen oplaadbaar</label>
 <select aria-label="Sorteer op" value={sort} onChange={e=>setSort(e.target.value)}>
 <option value="default">Standaardvolgorde</option><option value="low">Vanafprijs: laag naar hoog</option><option value="high">Vanafprijs: hoog naar laag</option><option value="az">Naam: A tot Z</option></select>
 </div>
 <div className="sg-count"><span role="status">{rows.length} {rows.length===1?"serie":"series"} · {rows.flat().length} uitvoeringen</span>
 {(kind!==0||power||search)&&<button onClick={reset}>Wis filters ×</button>}</div>
 <div className="sg-grid">
 {rows.length===0&&<p>{compact(search).includes("cros")?<>{crosText} <a className="underline" href="#afspraak">Vraag advies →</a></>:"Geen resultaten. Kies een ander type of wis uw filters."}</p>}
 {rows.slice(0,more?undefined:6).map((group,i)=>{
 const first=group[0],d=group.find(x=>x.slug===picked[first.family])??first;
 const checked=compare.some(x=>x.slug===d.slug);
 return <Fragment key={d.family}><article>
 <a href={link(d)} className="sg-photo"><Image priority={i===0} src={d.img} unoptimized alt={"Signia "+d.label} width={400} height={400}/></a>
 <div className="sg-data">
 <small>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"}</small>
 <h3><a href={link(d)}>{group.length===1?d.label:d.family}</a></h3>
 <p>{explain(d)}</p>
 {group.length>1&&<div role="group" aria-label={"Uitvoering "+d.family} className="sg-options"><span>Niveau</span>{group.map(x=><button key={x.slug} aria-pressed={x.slug===d.slug} onClick={()=>setPicked({...picked,[d.family]:x.slug})}>{x.level}</button>)}</div>}
 <div className="sg-cost" aria-live="polite">
 <small className="sg-selected">{d.label}</small>
 <strong>{eur(d.price)}</strong> per toestel
 {d.rating&&<small>★ {d.rating.replace(" / "," uit ")}</small>}</div>
 <a className="sg-link" href={link(d)}>Bekijk toestel →</a>
 <label><input type="checkbox" checked={checked} disabled={!checked&&compare.length>=3} onChange={()=>toggle(d)}/> Vergelijken</label>
 </div></article>{i===Math.min(rows.length,3)-1&&help}</Fragment>
 })}
 </div>
 {rows.length>6&&!more&&<button className="sg-more" onClick={()=>setMore(true)}>Bekijk alle {rows.length} series ↓</button>}
 {compare.length===0&&rows.length>1&&<a href="#modellen" className="sg-mobile" onClick={()=>setFilters(true)}>Filteren en sorteren ↑</a>}
 </section>
 <section className="sg-faq"><h2>Veelgestelde vragen over Signia</h2><details id="cros"><summary>Wanneer komt een CROS-zender in beeld?</summary><p>{crosText}</p><a className="underline" href="#afspraak">Vraag advies aan een audioloog →</a></details><details id="prix"><summary>Hoe lees ik de prijs per hoorapparaat?</summary><p>De prijs geldt voor één toestel op het gekozen niveau. Een eventuele tegemoetkoming van uw mutualiteit is nog niet afgetrokken. Selecteer een toestel voor de prijsberekening.</p></details>{faqItems.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </div>
 <section className="cro-signia-appointment" id="afspraak"><div className="wide cro-signia-appointment-grid"><div id="rendezvous"><h2>Persoonlijk advies over Signia</h2><p>Een audioloog helpt u kiezen op basis van uw gehoor, dagelijkse situaties en budget. Wij bellen u om de afspraak te plannen.</p>{chosen&&<p>Uw selectie: {chosen}</p>}</div><div className="cro-signia-form"><CompactAppointmentForm interest={chosen||"Signia hoorapparaten"}/></div></div></section>
 {compare.length>0&&<div className="sg-bar"><div className="wide"><span>{compare.length} van 3</span><button onClick={()=>setCompare([])}>Wissen</button><button className="sg-action" onClick={()=>dialog.current?.showModal()}>{compare.length===1?"Bekijk selectie":"Vergelijk nu"} →</button></div></div>}
 <dialog ref={dialog} aria-label="Vergelijk Signia"><div className="sg-count"><h2>Uw selectie</h2><button onClick={()=>dialog.current?.close()}>Sluiten ×</button></div>
 {compare.map(d=><div className="sg-row" key={d.slug}><Image unoptimized src={d.img} alt="" width={84} height={84}/><div><a href={link(d)}>{d.label}</a><p>{types[typeOf(d)]} · {rechargeable(d)?"Oplaadbaar":"Batterij"} · <strong>{eur(d.price)}</strong></p><p>{explain(d)}</p>{d.rating&&<small>★ {d.rating.replace(" / "," uit ")}</small>}</div><button aria-label={"Verwijder "+d.label} onClick={()=>{toggle(d);if(compare.length===1)dialog.current?.close()}}>×</button></div>)}
 <a className="sg-action" href="#afspraak" onClick={()=>dialog.current?.close()}>Bespreek uw keuze →</a></dialog>
 </main><ProductSiteFooter/></>;
}
