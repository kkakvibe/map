/* 지도랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'map-'로 시작하고, 옛 저장소를 지울 때도 'map-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'map-v26.12.24.13.22';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "img/bank.webp", "img/beach.webp", "img/big.webp", "img/bird.webp", "img/boat.webp", "img/book.webp", "img/castle.webp", "img/cow.webp", "img/crab.webp", "img/dance.webp", "img/flower.webp", "img/grape.webp", "img/heart.webp", "img/hospital.webp", "img/house.webp", "img/hut.webp", "img/island.webp", "img/king.webp", "img/leaf.webp", "img/mountain.webp", "img/noodle.webp", "img/orange.webp", "img/park.webp", "img/pot.webp", "img/rice.webp", "img/rock.webp", "img/school.webp", "img/sea.webp", "img/snow.webp", "img/store.webp", "img/swim.webp", "img/taxi.webp", "img/tent.webp", "img/tomato.webp", "img/train.webp", "img/tree.webp", "img/volcano.webp", "img/wave.webp", "img/whale.webp", "snd/1.wav", "snd/2.wav", "snd/5.wav", "snd/7.wav", "snd/start.wav", "flags/ar.webp", "flags/au.webp", "flags/br.webp", "flags/ca.webp", "flags/cn.webp", "flags/de.webp", "flags/eg.webp", "flags/es.webp", "flags/et.webp", "flags/fr.webp", "flags/gb.webp", "flags/in.webp", "flags/it.webp", "flags/jp.webp", "flags/ke.webp", "flags/kr.webp", "flags/mn.webp", "flags/mx.webp", "flags/nz.webp", "flags/sa.webp", "flags/th.webp", "flags/tr.webp", "flags/us.webp", "flags/vn.webp", "photo/창덕궁.webp", "photo/종묘.webp", "photo/북한산.webp", "photo/수원_화성.webp", "photo/남한산성.webp", "photo/강화_고인돌.webp", "photo/백령도_두무진.webp", "photo/강화_전등사.webp", "photo/설악산.webp", "photo/강릉단오제.webp", "photo/횡성한우고기.webp", "photo/보은_법주사.webp", "photo/단양_도담삼봉.webp", "photo/공주_공산성.webp", "photo/서천_갯벌.webp", "photo/태안해안.webp", "photo/국립세종수목원.webp", "photo/동춘당.webp", "photo/계룡산.webp", "photo/고창_고인돌.webp", "photo/익산_미륵사지_석탑.webp", "photo/순창전통고추장.webp", "photo/순천_갯벌.webp", "photo/보성녹차.webp", "photo/경주_불국사.webp", "photo/안동_하회마을.webp", "photo/팔공산.webp", "photo/도동서원.webp", "photo/군위_삼존석굴.webp", "photo/합천_해인사_장경판전.webp", "photo/한려해상.webp", "photo/김해_대성동_고분군.webp", "photo/반구천의_암각화.webp", "photo/태화강_국가정원.webp", "photo/태종대.webp", "photo/금정산.webp", "photo/한라산.webp", "photo/해녀문화.webp", "photo/제주한라봉.webp", "photo/이천쌀.webp", "photo/영동포도.webp", "photo/정부세종청사_옥상정원.webp", "photo/비암사_극락보전.webp", "photo/계족산성.webp", "photo/무등산.webp", "photo/독도.webp", "photo/목도_상록수림.webp", "photo/대저토마토.webp", "photo/경복궁_광화문.webp", "photo/후지산.webp", "photo/만리장성.webp", "photo/자유의_여신상.webp", "photo/빅벤.webp", "photo/에펠탑.webp", "photo/하롱베이.webp", "photo/타지마할.webp", "photo/붉은캥거루.webp", "photo/아마존_열대_우림.webp", "photo/피라미드.webp", "photo/노이슈반슈타인성.webp", "photo/모레인_호수.webp", "photo/콜로세움.webp", "photo/왓_아룬_사원.webp", "photo/테를지_국립공원.webp", "photo/사그라다_파밀리아.webp", "photo/마사이마라_초원.webp", "photo/치첸이트사_피라미드.webp", "photo/카파도키아.webp", "photo/밀퍼드_사운드.webp", "photo/페리토_모레노_빙하.webp", "photo/헤그라.webp", "photo/랄리벨라_바위_교회.webp", "flags/ch.webp", "photo/마터호른.webp", "flags/nl.webp", "photo/킨더다이크_풍차.webp", "flags/pt.webp", "photo/벨렝탑.webp", "flags/gr.webp", "photo/파르테논_신전.webp", "flags/ru.webp", "photo/성_바실리_대성당.webp", "flags/ph.webp", "photo/초콜릿_힐.webp", "flags/my.webp", "photo/페트로나스_트윈_타워.webp", "flags/id.webp", "photo/보로부두르_사원.webp", "flags/pe.webp", "photo/마추픽추.webp", "flags/cl.webp", "photo/모아이.webp", "flags/np.webp", "photo/에베레스트산.webp", "flags/ae.webp", "photo/리와_사막.webp", "flags/be.webp", "photo/그랑플라스_광장.webp", "flags/at.webp", "photo/쇤브룬_궁전.webp", "flags/se.webp", "photo/스톡홀름_옛_시가지.webp", "flags/no.webp", "photo/게이랑에르_피오르.webp", "flags/fi.webp", "photo/산타클로스_마을.webp", "flags/dk.webp", "photo/뉘하운_항구.webp", "flags/pl.webp", "photo/바벨성.webp", "flags/cz.webp", "photo/카를교.webp", "flags/hu.webp", "photo/부다페스트_국회의사당.webp", "flags/is.webp", "photo/스코가포스_폭포.webp", "flags/ie.webp", "photo/모허_절벽.webp", "flags/kh.webp", "photo/앙코르_와트.webp", "flags/la.webp", "photo/탓_루앙.webp", "flags/mm.webp", "photo/바간.webp", "flags/za.webp", "photo/테이블산.webp", "flags/ma.webp", "photo/셰프샤우엔.webp", "flags/tz.webp", "photo/킬리만자로산.webp", "flags/cu.webp", "photo/아바나_옛_자동차.webp", "flags/jm.webp", "photo/던스강_폭포.webp", "flags/co.webp", "flags/ec.webp", "photo/갈라파고스땅거북.webp", "flags/uz.webp", "photo/레기스탄_광장.webp", "flags/kz.webp", "photo/차른_협곡.webp", "flags/jo.webp", "photo/페트라.webp", "flags/qa.webp", "photo/알주바라_요새.webp", "flags/pk.webp", "photo/바드샤히_모스크.webp", "flags/bd.webp", "photo/순다르반스_숲.webp", "flags/bt.webp", "photo/탁상_사원.webp", "flags/ir.webp", "photo/페르세폴리스.webp", "flags/ua.webp", "photo/성_소피아_대성당.webp", "flags/hr.webp", "photo/플리트비체_호수.webp", "flags/ro.webp", "photo/브란성.webp", "flags/gh.webp", "photo/카쿰_국립공원.webp", "flags/ng.webp", "photo/주마_바위.webp", "flags/mg.webp", "photo/바오바브나무.webp", "flags/sn.webp", "photo/레트바_호수.webp", "flags/tn.webp", "photo/엘젬_원형_경기장.webp", "flags/zw.webp", "photo/빅토리아_폭포.webp", "flags/cr.webp", "photo/아레날_화산.webp", "flags/pa.webp", "photo/파나마_운하.webp", "flags/gt.webp", "photo/티칼.webp", "flags/uy.webp", "photo/콜로니아델사크라멘토.webp", "flags/fj.webp", "photo/마마누카_제도.webp", "flags/pg.webp", "photo/극락조.webp", "photo/과타페_호수.webp"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('map-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('map-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd|flags|photo)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
