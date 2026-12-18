// ================================================================
// Heavens of Donghua — Photo Data
// ----------------------------------------------------------------
// HOW TO ADD YOUR OWN PHOTOS:
//   1. Drop the image file into the ./photos/ folder
//   2. Add an entry below with:  url: 'photos/your-file.jpg'
//
// CATEGORIES:  character | creature | scene | cosplay | poster | gif
// RATIO:       width / height  (0.8 = 4:5 portrait, 1.78 = 16:9)
// ================================================================

window.DONGHUA_DATA = {
  photos: [
    // ============ CHARACTERS ============
    { id:'p001', title:'Xiao Yan — Flame Emperor', series:'Battle Through the Heavens',
      category:'character', url:'https://picsum.photos/seed/xiaoyan1/800/1000', ratio:0.8,
      tags:['xiao yan','battle through the heavens','fire','flame emperor','character'],
      description:'Xiao Yan in his Flame Emperor form, wreathed in golden fire.' },

    { id:'p002', title:'Medusa — Snake Empress', series:'Battle Through the Heavens',
      category:'character', url:'https://picsum.photos/seed/medusa2/800/1000', ratio:0.8,
      tags:['medusa','snake empress','battle through the heavens','queen','character'],
      description:'The Snake-People Empress with a regal aura.' },

    { id:'p003', title:'Tang San — Asura God', series:'Soul Land',
      category:'character', url:'https://picsum.photos/seed/tangsan3/800/1000', ratio:0.8,
      tags:['tang san','soul land','asura','god','character'],
      description:'Tang San ascending as the Asura God.' },

    { id:'p004', title:'Huo Yuhao — Eye of the Asura', series:'Soul Land 2',
      category:'character', url:'https://picsum.photos/seed/huoyuhao4/800/1000', ratio:0.8,
      tags:['huo yuhao','soul land 2','character','spirit eyes'],
      description:'Huo Yuhao with his Spirit Eyes awakened.' },

    { id:'p005', title:'Shi Hao — The Undying', series:'Perfect World',
      category:'character', url:'https://picsum.photos/seed/shihao5/800/1000', ratio:0.8,
      tags:['shi hao','perfect world','undying','character'],
      description:'Shi Hao, the young Undying.' },

    { id:'p006', title:'Wang Lin — Renegade', series:'Renegade Immortal',
      category:'character', url:'https://picsum.photos/seed/wanglin6/800/1000', ratio:0.8,
      tags:['wang lin','renegade immortal','cultivator','character'],
      description:'Wang Lin, the renegade cultivator.' },

    { id:'p007', title:'Zhuque — Vermilion Bird', series:'The Legend of Zhuque',
      category:'character', url:'https://picsum.photos/seed/zhuque7/800/1000', ratio:0.8,
      tags:['zhuque','vermilion bird','phoenix','character'],
      description:'The Vermilion Bird spirit.' },

    { id:'p008', title:'Ye Fan — Holy Body', series:'Perfect World',
      category:'character', url:'https://picsum.photos/seed/yefan8/800/1000', ratio:0.8,
      tags:['ye fan','perfect world','holy body','character'],
      description:'Ye Fan, the young Holy Body.' },

    // ============ CREATURES ============
    { id:'p010', title:'Heavenly Serpent', series:'Battle Through the Heavens',
      category:'creature', url:'https://picsum.photos/seed/serpent10/900/900', ratio:1,
      tags:['serpent','creature','battle through the heavens','snake'],
      description:'The ancient Heavenly Serpent.' },

    { id:'p011', title:'Fire Wolf King', series:'Soul Land',
      category:'creature', url:'https://picsum.photos/seed/firewolf11/900/900', ratio:1,
      tags:['fire wolf','creature','soul land','wolf'],
      description:'The Fire Wolf King spirit beast.' },

    { id:'p012', title:'Phoenix Spirit', series:'Perfect World',
      category:'creature', url:'https://picsum.photos/seed/phoenix12/900/900', ratio:1,
      tags:['phoenix','creature','perfect world','bird'],
      description:'The blazing Phoenix Spirit.' },

    { id:'p013', title:'Nine-Tailed Fox', series:'Jade Dynasty',
      category:'creature', url:'https://picsum.photos/seed/ninetail13/900/900', ratio:1,
      tags:['nine tailed fox','creature','jade dynasty','fox'],
      description:'The Nine-Tailed Fox spirit.' },

    { id:'p014', title:'Azure Dragon', series:'Soul Land',
      category:'creature', url:'https://picsum.photos/seed/azuredragon14/900/900', ratio:1,
      tags:['azure dragon','creature','soul land','dragon'],
      description:'The Azure Dragon spirit.' },

    // ============ SCENES ============
    { id:'p020', title:'Flame Mountain', series:'Battle Through the Heavens',
      category:'scene', url:'https://picsum.photos/seed/flamemtn20/1600/900', ratio:1.78,
      tags:['flame mountain','scene','battle through the heavens','fire'],
      description:'The burning Flame Mountain.' },

    { id:'p021', title:'Spirit Hall', series:'Soul Land',
      category:'scene', url:'https://picsum.photos/seed/spirithall21/1600/900', ratio:1.78,
      tags:['spirit hall','scene','soul land','hall'],
      description:'The grand Spirit Hall.' },

    { id:'p022', title:'Immortal Mountain', series:'Renegade Immortal',
      category:'scene', url:'https://picsum.photos/seed/immortalm22/1600/900', ratio:1.78,
      tags:['immortal mountain','scene','renegade immortal','mountain'],
      description:'The immortal mountains in mist.' },

    { id:'p023', title:'Heavenly Gate', series:'Perfect World',
      category:'scene', url:'https://picsum.photos/seed/heavengate23/1600/900', ratio:1.78,
      tags:['heavenly gate','scene','perfect world','gate'],
      description:'The gate to the heavens opens.' },

    { id:'p024', title:'Blue Lotus Pond', series:'Jade Dynasty',
      category:'scene', url:'https://picsum.photos/seed/lotuspond24/1600/900', ratio:1.78,
      tags:['blue lotus','scene','jade dynasty','pond'],
      description:'The Blue Lotus Pond at dawn.' },

    { id:'p025', title:'Starry Void', series:'Soul Land',
      category:'scene', url:'https://picsum.photos/seed/starryvoid25/1600/900', ratio:1.78,
      tags:['starry void','scene','soul land','space'],
      description:'The starry void above the Spirit Realm.' },

    { id:'p026', title:'Battlefield at Dusk', series:'Battle Through the Heavens',
      category:'scene', url:'https://picsum.photos/seed/battlefield26/1600/900', ratio:1.78,
      tags:['battlefield','scene','battle through the heavens','war'],
      description:'The battlefield under a crimson sky.' },

    // ============ COSPLAY ============
    { id:'p030', title:'Xiao Yan Cosplay', series:'Battle Through the Heavens',
      category:'cosplay', url:'https://picsum.photos/seed/cosxiaoyan30/800/1000', ratio:0.8,
      tags:['cosplay','xiao yan','battle through the heavens','costume'],
      description:'Cosplay of Xiao Yan in Flame Emperor attire.' },

    { id:'p031', title:'Medusa Cosplay', series:'Battle Through the Heavens',
      category:'cosplay', url:'https://picsum.photos/seed/cosmedusa31/800/1000', ratio:0.8,
      tags:['cosplay','medusa','battle through the heavens','costume'],
      description:'Cosplay of Medusa, the Snake Empress.' },

    { id:'p032', title:'Tang San Cosplay', series:'Soul Land',
      category:'cosplay', url:'https://picsum.photos/seed/costangsan32/800/1000', ratio:0.8,
      tags:['cosplay','tang san','soul land','costume'],
      description:'Cosplay of Tang San with Asura arms.' },

    { id:'p033', title:'Fox Spirit Cosplay', series:'Jade Dynasty',
      category:'cosplay', url:'https://picsum.photos/seed/cosfox33/800/1000', ratio:0.8,
      tags:['cosplay','fox spirit','jade dynasty','costume'],
      description:'Cosplay of the Nine-Tailed Fox.' },

    // ============ POSTERS ============
    { id:'p040', title:'Battle Through the Heavens — Poster', series:'Battle Through the Heavens',
      category:'poster', url:'https://picsum.photos/seed/posterbtth40/700/1000', ratio:0.7,
      tags:['poster','battle through the heavens','series'],
      description:'Series poster for Battle Through the Heavens.' },

    { id:'p041', title:'Soul Land — Poster', series:'Soul Land',
      category:'poster', url:'https://picsum.photos/seed/postersoul41/700/1000', ratio:0.7,
      tags:['poster','soul land','series'],
      description:'Series poster for Soul Land.' },

    { id:'p042', title:'Perfect World — Poster', series:'Perfect World',
      category:'poster', url:'https://picsum.photos/seed/posterpw42/700/1000', ratio:0.7,
      tags:['poster','perfect world','series'],
      description:'Series poster for Perfect World.' },

    { id:'p043', title:'Renegade Immortal — Poster', series:'Renegade Immortal',
      category:'poster', url:'https://picsum.photos/seed/posterri43/700/1000', ratio:0.7,
      tags:['poster','renegade immortal','series'],
      description:'Series poster for Renegade Immortal.' },

    { id:'p044', title:'Jade Dynasty — Poster', series:'Jade Dynasty',
      category:'poster', url:'https://picsum.photos/seed/posterjd44/700/1000', ratio:0.7,
      tags:['poster','jade dynasty','series'],
      description:'Series poster for Jade Dynasty.' },

    { id:'p045', title:'Throne of Seal — Poster', series:'Throne of Seal',
      category:'poster', url:'https://picsum.photos/seed/posterthrone45/700/1000', ratio:0.7,
      tags:['poster','throne of seal','series'],
      description:'Series poster for Throne of Seal.' },

    // ============ GIFs ============
    { id:'p050', title:'Flame Burst (GIF)', series:'Battle Through the Heavens',
      category:'gif', url:'https://picsum.photos/seed/gifflame50/800/800', ratio:1,
      tags:['gif','flame','battle through the heavens','animation'],
      description:'Animated flame burst. (Replace with a .gif in ./photos/)' },
  ],

  series: [
    'Battle Through the Heavens','Soul Land','Soul Land 2','Perfect World',
    'Renegade Immortal','Jade Dynasty','Throne of Seal','The Legend of Zhuque'
  ]
};