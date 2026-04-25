// Product catalog + shared data
const COLORS = {
  classic:  { name:'Classic Black', hex:'#111111' },
  red:      { name:'Signal Red',    hex:'#E8001C' },
  grey:     { name:'Concrete Grey', hex:'#6B6B6B' },
  sand:     { name:'Sand Canvas',   hex:'#b8a078' },
  olive:    { name:'Olive Banner',  hex:'#5a6638' },
  blue:     { name:'Deep Indigo',   hex:'#2a4266' },
  brown:    { name:'Tire Brown',    hex:'#3a2a1e' },
  cream:    { name:'Offcut Cream',  hex:'#e8e0cc' },
};

// image map: product id + color key => asset path
const IMG = {
  'beanbag':     { classic:'assets/beanbag-black.png', red:'assets/beanbag-red.png', grey:'assets/beanbag-grey.png', olive:'assets/beanbag-olive.png', brown:'assets/beanbag-brown.png', blue:'assets/beanbag-blue.png' },
  'duo-laze':    { classic:'assets/duo-laze-black.png', red:'assets/duo-laze-red.png', olive:'assets/duo-laze-olive.png', brown:'assets/duo-laze-brown.png' },
  'single-laze': { classic:'assets/single-laze-black.png', red:'assets/single-laze-red.png', grey:'assets/single-laze-grey.png' },
  'snug-large':  { classic:'assets/snug-large-black.png', grey:'assets/snug-large-grey.png', brown:'assets/snug-large-brown.png', olive:'assets/snug-large-olive.png' },
  'cloud':       { classic:'assets/cloud-black.png', red:'assets/cloud-red.png' },
  'drum':        { classic:'assets/drum-black.png', red:'assets/drum-red.png' },
  'hassock':     { classic:'assets/hassock-black.png', red:'assets/hassock-red.png', blue:'assets/hassock-blue.png', brown:'assets/hassock-brown.png' },
  'long-duo-laze':{classic:'assets/long-duo-laze-black.png', red:'assets/long-duo-laze-red.png', grey:'assets/long-duo-laze-grey.png', olive:'assets/long-duo-laze-olive.png' },
  'long-single-laze':{classic:'assets/long-single-laze-black.png', red:'assets/long-single-laze-red.png', grey:'assets/long-single-laze-grey.png'},
  'hassock-s':   { brown:'assets/hassock-s-brown.png' },
};

const PRODUCTS = [
  { id:'beanbag',      name:'The Beanbag',      price:195, category:'beanbags', size:'One Size',
    material:'Upcycled PVC banner + tire tube handles',
    colors:['red','classic','grey','brown','olive','blue'], blob:'classic', badge:'BESTSELLER',
    desc:'The original. A sculpted beanbag cut from discarded highway billboards — each one carries the imperfect typography of its past life as advertising.' },
  { id:'long-duo-laze',name:'Long Duo Laze',    price:360, category:'beanbags', size:'One Size',
    material:'Extended two-seat banner',
    colors:['classic','red','grey','olive'], blob:'classic' },
  { id:'long-single-laze',name:'Long Single Laze',price:240, category:'beanbags', size:'One Size',
    material:'Extended single-seat banner',
    colors:['classic','red','grey'], blob:'classic' },
  { id:'duo-laze',     name:'Duo Laze',         price:220, category:'beanbags', size:'One Size',
    material:'Double-stitched PVC, two-seat',
    colors:['classic','red','olive','brown'], blob:'classic', badge:'NEW' },
  { id:'single-laze',  name:'Single Laze',      price:125, category:'beanbags', size:'One Size',
    material:'Single-panel PVC, reinforced seam',
    colors:['classic','red','grey'], blob:'classic' },
  { id:'hassock',      name:'Hassock',          price:65,  category:'poufs',    size:'One Size',
    material:'Low pouf, fabric offcut top',
    colors:['classic','red','blue','brown'], blob:'classic' },
  { id:'snug-large',   name:'Snug Large',       price:90,  category:'beanbags', size:'L',
    material:'Heavyweight banner, tufted',
    colors:['classic','grey','brown','olive'], blob:'classic' },
  { id:'cloud',        name:'The Cloud',        price:75,  category:'poufs',    size:'One Size',
    material:'Cushion-shape soft banner',
    colors:['classic','red'], blob:'classic', badge:'HOT' },
  { id:'drum',         name:'Drum',             price:40,  category:'poufs',    size:'S',
    material:'Cylindrical pouf, webbing handle',
    colors:['classic','red'], blob:'classic' },
  { id:'hassock-s',    name:'Hassock S',        price:35,  category:'poufs',    size:'S',
    material:'Compact pouf',
    colors:['brown'], blob:'brown' },
];

const RELATED = ['beanbag','duo-laze','drum','cloud'];

window.WS = { COLORS, PRODUCTS, RELATED, IMG };
