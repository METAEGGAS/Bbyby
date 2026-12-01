(function(){
if(document.getElementById('accountOverlay')){document.getElementById('accountOverlay').style.display='block';return;}

var GH='https://raw.githubusercontent.com/METAEGGAS/amana/main/';

var css=`
#accountOverlay{position:fixed;top:0;left:0;right:0;bottom:60px;max-width:480px;margin:0 auto;background:#F5F6FA;z-index:9998;overflow-y:auto;font-family:'Noto Sans Arabic',-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;direction:rtl}
#accountOverlay .ac-header{background:linear-gradient(180deg,#8B7FE8 0%,#9B8FF0 50%,#A99EF5 100%);padding:14px 16px 90px;position:relative;overflow:hidden}
#accountOverlay .ac-header::before{content:'';position:absolute;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.08);top:-100px;right:-80px}
#accountOverlay .ac-header::after{content:'';position:absolute;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.06);bottom:-50px;left:-60px}
#accountOverlay .ac-top{display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2;margin-bottom:22px;direction:ltr}
#accountOverlay .ac-top-icons{display:flex;gap:16px;align-items:center}
#accountOverlay .ac-top-icons svg{width:22px;height:22px;fill:#fff;cursor:pointer}
#accountOverlay .ac-top-icons img{width:22px;height:22px;cursor:pointer;object-fit:contain}
#accountOverlay .ac-settings{background:rgba(255,255,255,.2);width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer}
#accountOverlay .ac-settings img{width:20px;height:20px;object-fit:contain}
#accountOverlay .ac-profile{text-align:center;position:relative;z-index:2}
#accountOverlay .ac-avatar-wrap{position:relative;width:88px;height:88px;margin:0 auto 14px}
#accountOverlay .ac-avatar-wrap img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.4)}
#accountOverlay .ac-cam{position:absolute;bottom:0;right:50%;transform:translateX(50%);background:rgba(0,0,0,.5);width:100%;height:26px;border-radius:0 0 50% 50%;display:flex;align-items:flex-start;justify-content:center;padding-top:2px;overflow:hidden}
#accountOverlay .ac-cam svg{width:16px;height:16px;fill:#fff}
#accountOverlay .ac-email{color:#fff;font-size:17px;font-weight:700;display:inline-flex;align-items:center;gap:8px;direction:ltr}
#accountOverlay .ac-vip{background:transparent;color:#FFD84D;font-size:14px;font-weight:800;letter-spacing:.5px}
#accountOverlay .ac-card{background:#fff;border-radius:14px;margin:-70px 16px 0;padding:18px;position:relative;z-index:3;box-shadow:0 4px 16px rgba(0,0,0,.06)}
#accountOverlay .ac-ids-row{display:flex;justify-content:space-between;align-items:center;direction:ltr}
#accountOverlay .ac-id-group{display:flex;align-items:center;gap:6px}
#accountOverlay .ac-id-group.rtl{direction:rtl}
#accountOverlay .ac-row-label{color:#8A8F9C;font-size:13px}
#accountOverlay .ac-row-val{color:#1A1A1A;font-size:14px;font-weight:700}
#accountOverlay .ac-copy{width:14px;height:14px;cursor:pointer;opacity:.5}
#accountOverlay .ac-divider{height:1px;background:#ECEEF4;margin:14px 0}
#accountOverlay .ac-assets-row{display:flex;justify-content:space-between;align-items:center;direction:ltr}
#accountOverlay .ac-assets-label{display:flex;align-items:center;gap:6px;color:#8A8F9C;font-size:13px}
#accountOverlay .ac-assets-label svg{width:16px;height:16px;stroke:#8A8F9C;fill:none;stroke-width:1.6;cursor:pointer}
#accountOverlay .ac-assets-info{color:#8A8F9C;font-size:13px;display:flex;align-items:center;gap:4px;cursor:pointer}
#accountOverlay .ac-assets-info svg{width:14px;height:14px;fill:none;stroke:#8A8F9C;stroke-width:2}
#accountOverlay .ac-balance{color:#7B6FE0;font-size:32px;font-weight:800;margin-top:6px;letter-spacing:.5px;text-align:left}
#accountOverlay .ac-actions{background:#fff;border-radius:14px;margin:14px 16px 0;padding:18px 10px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;box-shadow:0 2px 10px rgba(0,0,0,.04);direction:ltr}
#accountOverlay .ac-action{display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;padding:6px 0}
#accountOverlay .ac-action-ic{width:50px;height:50px;background:#EEE9FB;border-radius:12px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
#accountOverlay .ac-action-ic img{width:100%;height:100%;object-fit:contain}
#accountOverlay .ac-action-tx{font-size:11.5px;color:#1A1A1A;font-weight:600;text-align:center;line-height:1.3}
#accountOverlay .ac-menu{background:#fff;border-radius:14px;margin:14px 16px 20px;padding:4px 0;box-shadow:0 2px 10px rgba(0,0,0,.04)}
#accountOverlay .ac-item{display:flex;align-items:center;padding:16px 18px;cursor:pointer;border-bottom:1px solid #F0F2F7;direction:ltr}
#accountOverlay .ac-item:last-child{border-bottom:none}
#accountOverlay .ac-item-ic{width:26px;height:26px;display:flex;align-items:center;justify-content:center;margin-right:14px}
#accountOverlay .ac-item-ic img{width:22px;height:22px;object-fit:contain}
#accountOverlay .ac-item-tx{flex:1;font-size:14px;color:#1A1A1A;font-weight:600;text-align:left}
#accountOverlay .ac-plain{border:0;padding:0;background:none;color:inherit;cursor:pointer;font:inherit}
#accountOverlay .ac-top-icons .ac-plain{display:grid;min-width:34px;min-height:34px;place-items:center;border-radius:8px;background:#ffffff23}
#accountOverlay #acEmail{overflow-wrap:anywhere;text-align:center}
#accountOverlay .ac-email{max-width:100%;flex-wrap:wrap;justify-content:center}
#accountOverlay .ac-ids-row{flex-wrap:wrap;gap:10px}
#accountOverlay .ac-row-val{user-select:text;overflow-wrap:anywhere;max-width:100%;direction:ltr}
#accountOverlay .ac-copy{width:28px;height:28px;color:#51467e;opacity:1;display:grid;place-items:center;flex-shrink:0}
#accountOverlay .ac-copy svg{width:15px;height:15px;fill:currentColor}
#accountOverlay .ac-copy:disabled,#accountOverlay .ac-plain:disabled{opacity:.45;cursor:default}
#accountOverlay #acWheel{border:0;background:transparent;font:inherit}
#accountOverlay .ac-status{position:fixed;z-index:4;inset:auto 12px 70px;margin:auto;width:max-content;max-width:min(440px,calc(100% - 24px));padding:10px 14px;border-radius:10px;background:#292237;color:white;opacity:0;pointer-events:none}
#accountOverlay .ac-status.ac-visible{opacity:1}
#accountOverlay :focus-visible{outline:3px solid #8772ef;outline-offset:3px}
#accountOverlay .ac-item-arr{width:16px;height:16px;fill:none;stroke:#C4C8D1;stroke-width:2;transform:rotate(180deg)}

#verifyOverlay{position:fixed;top:0;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;background:#f4f3fb;z-index:9999;overflow-y:auto;direction:rtl;font-family:'Segoe UI',Tahoma,sans-serif}
#verifyOverlay *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Tahoma,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}
#verifyOverlay input{user-select:text}
#verifyOverlay .hd{position:relative;background:linear-gradient(135deg,#6c6cf0,#8b5cf6);color:#fff;text-align:center;padding:20px 0 22px;font-size:20px;font-weight:800;overflow:hidden}
#verifyOverlay .hd .bg{position:absolute;inset:0;background:url('https://i.ibb.co/hRm446rn/IMG.png') center/cover;opacity:.5}
#verifyOverlay .hd .t{position:relative}
#verifyOverlay .hd .bk{position:absolute;left:14px;top:20px;cursor:pointer}
#verifyOverlay svg{display:block}
#verifyOverlay .card{background:#fff;border-radius:14px;margin:16px;padding:10px 20px;box-shadow:0 2px 10px rgba(0,0,0,.05)}
#verifyOverlay .row{display:flex;flex-direction:row-reverse;align-items:center;gap:16px;padding:20px 0;border-bottom:1.5px solid #eee;cursor:pointer}
#verifyOverlay .row:last-child{border:0}
#verifyOverlay .row .ic{width:26px;height:26px;color:#4a4a55;flex-shrink:0}
#verifyOverlay .row .lb{flex:1;color:#888;font-size:15px;font-weight:600}
#verifyOverlay .row .vl{flex:1;color:#1c1c22;font-size:15px;font-weight:700}
#verifyOverlay .row .ar{color:#999}
#verifyOverlay .row input{flex:1;border:0;outline:0;font-size:15px;font-weight:600;color:#1c1c22;background:none;font-family:inherit;text-align:right}
#verifyOverlay .row input::placeholder{color:#a3a3ad;font-weight:500}
#verifyOverlay .row input:disabled{color:#666}
#verifyOverlay .sec{margin:20px 18px 10px;font-size:17px;font-weight:800;color:#1c1c22}
#verifyOverlay .up{background:#efeafd;border-radius:14px;margin:0 16px 16px;padding:36px 18px 16px;text-align:center;cursor:pointer;display:block}
#verifyOverlay .up.dis{opacity:.7;pointer-events:none}
#verifyOverlay .up .fr{position:relative;background:#d9cffb;border-radius:10px;padding:28px 14px}
#verifyOverlay .c{position:absolute;width:28px;height:28px;border:5px solid #b39df0}
#verifyOverlay .c1{top:8px;left:8px;border-right:0;border-bottom:0;border-radius:9px 0 0 0}
#verifyOverlay .c2{top:8px;right:8px;border-left:0;border-bottom:0;border-radius:0 9px 0 0}
#verifyOverlay .c3{bottom:8px;left:8px;border-right:0;border-top:0;border-radius:0 0 0 9px}
#verifyOverlay .c4{bottom:8px;right:8px;border-left:0;border-top:0;border-radius:0 0 9px 0}
#verifyOverlay .up img{max-width:155px;display:block;margin:auto}
#verifyOverlay .up p{color:#7d77a0;font-size:13px;font-weight:600;margin-top:16px}
#verifyOverlay .up input[type=file]{display:none}
#verifyOverlay .btn{display:block;width:calc(100% - 32px);margin:12px 16px 32px;padding:16px;border:0;border-radius:12px;background:#2f6bff;color:#fff;font-size:18px;font-weight:800;cursor:pointer;font-family:inherit}
#verifyOverlay .btn:disabled{background:#9bb0e0;cursor:not-allowed}
#verifyOverlay .ov{display:none;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:10}
#verifyOverlay .ov.on{display:flex;align-items:flex-end;justify-content:center}
#verifyOverlay .sh{width:100%;max-width:480px;background:#fff;border-radius:18px 18px 0 0;padding:22px 20px 32px;max-height:70vh;overflow-y:auto}
#verifyOverlay .sh .hd2{display:flex;justify-content:space-between;align-items:center;font-size:18px;font-weight:800;margin-bottom:12px;position:sticky;top:0;background:#fff;padding-bottom:8px}
#verifyOverlay .sh .x{cursor:pointer;color:#999}
#verifyOverlay .opt{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;padding:19px 4px;border-bottom:1.5px solid #f0f0f0;font-size:15px;font-weight:700;color:#2a2a32;cursor:pointer}
#verifyOverlay .opt:last-child{border:0}
#verifyOverlay .opt.sel{color:#7c5cf0}
#verifyOverlay .opt .ck{color:#7c5cf0}
#verifyOverlay .sr{width:100%;padding:10px;border:1.5px solid #eee;border-radius:8px;font-size:14px;margin-bottom:10px;font-family:inherit;text-align:right;box-sizing:border-box}
#verifyOverlay .vf-state{display:none;position:absolute;inset:0;padding:24px;align-items:center;justify-content:center;flex-direction:column;gap:16px;text-align:center;color:#1c1c22;font-size:18px;font-weight:800}
#verifyOverlay .vf-spin{width:40px;height:40px;border:4px solid #ded7fa;border-top-color:#7154dd;border-radius:50%;animation:vfSpin .8s linear infinite}
#verifyOverlay:not([data-verify-view="form"])>.vf-form{display:none}
#verifyOverlay[data-verify-view="loading"]>.vf-state,#verifyOverlay[data-verify-view="pending"]>.vf-state,#verifyOverlay[data-verify-view="approved"]>.vf-state,#verifyOverlay[data-verify-view="error"]>.vf-state{display:flex}
#verifyOverlay[data-verify-view="approved"] .vf-spin,#verifyOverlay[data-verify-view="error"] .vf-spin{display:none}
#verifyOverlay .vf-retry{display:none;border:0;border-radius:8px;padding:10px 18px;background:#2f6bff;color:#fff;font:inherit;cursor:pointer}
#verifyOverlay[data-verify-view="error"] .vf-retry{display:block}
@keyframes vfSpin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#verifyOverlay .vf-spin{animation:none}}
#verifyOverlay .au{position:fixed;inset:0;background:#f4f3fb;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;padding:20px}
#verifyOverlay .au.on{display:flex}
#verifyOverlay .au .box{width:100%;max-width:360px;background:#fff;padding:30px 22px;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
#verifyOverlay .au h2{text-align:center;margin-bottom:20px;color:#1c1c22;font-size:20px}
#verifyOverlay .au input{width:100%;padding:13px;border:1.5px solid #ddd;border-radius:8px;margin-bottom:12px;font-size:15px;font-family:inherit;text-align:right;box-sizing:border-box}
#verifyOverlay .au button{width:100%;padding:14px;border:0;border-radius:8px;background:#2f6bff;color:#fff;font-weight:800;font-size:16px;cursor:pointer;margin-bottom:10px;font-family:inherit}
#verifyOverlay .au .sw{text-align:center;color:#2f6bff;cursor:pointer;font-size:14px;font-weight:600}
#verifyOverlay .au .er{color:#e53935;font-size:13px;text-align:center;margin-bottom:10px;min-height:18px}

/* ===== صفحة القسيمة (couponOverlay) — نسخة حرفية من الصورة المرجعية — اتجاه أجنبي LTR بالكامل ===== */
#couponOverlay{position:fixed;top:0;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;background:#F5F6FA;z-index:9999;overflow:hidden;font-family:'Noto Sans Arabic',-apple-system,'Segoe UI',Tahoma,Arial,sans-serif;direction:ltr;display:flex;flex-direction:column}
#couponOverlay *{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#couponOverlay .cp-hd{position:relative;background:#8B7FE8 url('https://i.ibb.co/hRm446rn/IMG.png') center/cover no-repeat;color:#fff;text-align:center;padding:17px 0;font-size:17px;font-weight:800;flex-shrink:0}
#couponOverlay .cp-hd .cp-bk{position:absolute;left:14px;top:50%;transform:translateY(-50%);cursor:pointer;display:flex;align-items:center;justify-content:center;width:28px;height:28px}
#couponOverlay .cp-hd .cp-bk svg{width:22px;height:22px;stroke:#fff;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
#couponOverlay .cp-tabs{display:flex;background:#fff;overflow-x:auto;white-space:nowrap;scrollbar-width:none;flex-shrink:0}
#couponOverlay .cp-tabs::-webkit-scrollbar{display:none}
#couponOverlay .cp-tab{padding:14px 16px 12px;font-size:13.5px;color:#9AA0AB;font-weight:600;cursor:pointer;position:relative;flex-shrink:0;line-height:1.4}
#couponOverlay .cp-tab.on{color:#1A1A1A;font-weight:800}
#couponOverlay .cp-tab.on::after{content:'';position:absolute;bottom:0;left:10px;right:10px;height:3.5px;border-radius:4px 4px 0 0;background:#7B6FE0}
#couponOverlay .cp-body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:90px}
#couponOverlay .cp-empty{width:110px;height:110px;object-fit:contain}
#couponOverlay .cp-empty-tx{margin-top:16px;color:#9AA0AB;font-size:14px;font-weight:600}
#couponOverlay .cp-lg{position:absolute;inset:0;background:#fff;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:30vh}
#couponOverlay .cp-lg img{width:80px;height:80px}

/* ===== صفحة مستواي (levelOverlay) — نفس تصميم ملف mstea.html حرفيًا — اتجاه LTR ===== */
#levelOverlay{position:fixed;top:0;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;background:#f6f6fa;z-index:9999;overflow-y:auto;direction:ltr;font-family:'Segoe UI',Arial,sans-serif}
#levelOverlay *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',Arial,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none}
#levelOverlay .hdr{background:url('https://i.ibb.co/hRm446rn/IMG.png') center/cover no-repeat,#7a63e8;height:56px;display:flex;align-items:center;justify-content:center;position:relative;color:#fff}
#levelOverlay .hdr .bk{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:22px;cursor:pointer}
#levelOverlay .hdr h1{font-size:17px;font-weight:600}
#levelOverlay .wrap{padding:14px}
#levelOverlay .card{background:linear-gradient(120deg,#6f5ae0 0%,#8a76f2 55%,#7d68ec 100%);border-radius:18px;padding:26px 20px 22px;position:relative;color:#fff;overflow:hidden;box-shadow:0 6px 18px rgba(110,90,220,.25)}
#levelOverlay .card:before{content:'';position:absolute;right:-40px;top:-40px;width:220px;height:220px;background:radial-gradient(circle,rgba(255,255,255,.12),transparent 70%)}
#levelOverlay .badge{position:absolute;top:14px;right:0;background:rgba(60,40,160,.55);padding:8px 16px 8px 14px;border-radius:14px 0 0 14px;font-size:12px;font-weight:600}
#levelOverlay .vip{font-size:42px;font-weight:800;letter-spacing:2px}
#levelOverlay .stars{margin:8px 0 14px;display:flex;gap:8px}
#levelOverlay .stars svg{width:26px;height:26px;stroke:#cbbffb;fill:none;stroke-width:1.4;opacity:.85}
#levelOverlay .clevel{display:flex;align-items:center;gap:8px;font-size:14px;opacity:.95}
#levelOverlay .clevel i{display:inline-block;width:7px;height:14px;border:1.5px solid #fff;border-radius:2px}
#levelOverlay .panel{background:#fff;border-radius:14px;margin-top:14px;padding:6px 18px 18px;box-shadow:0 2px 8px rgba(0,0,0,.04)}
#levelOverlay .phead{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid #eee}
#levelOverlay .phead b{font-size:16px}
#levelOverlay .ref{display:flex;align-items:center;gap:6px;color:#555;font-size:13px;cursor:pointer}
#levelOverlay .ref svg{width:16px;height:16px;stroke:#666;fill:none;stroke-width:2}
#levelOverlay .rows{display:flex;justify-content:space-around;padding:26px 0 20px;position:relative}
#levelOverlay .rows:before{content:'';position:absolute;left:50%;top:20%;bottom:20%;width:1px;background:#eee}
#levelOverlay .item{display:flex;flex-direction:column;align-items:center;gap:12px;cursor:pointer;flex:1}
#levelOverlay .item .ic{width:56px;height:56px;border-radius:50%;background:#f0edff;display:flex;align-items:center;justify-content:center}
#levelOverlay .item .ic svg{width:28px;height:28px;stroke:#7a63e8;fill:none;stroke-width:1.6}
#levelOverlay .item span{font-size:13px;color:#333;display:flex;align-items:center;gap:5px;font-weight:600}
#levelOverlay .item span em{font-style:normal;font-size:15px}
#levelOverlay .note{background:#f6f8fc;border-radius:10px;padding:12px 14px;font-size:12px;color:#666;line-height:1.7;display:flex;gap:10px;align-items:flex-start}
#levelOverlay .note svg{flex-shrink:0;width:18px;height:18px;stroke:#7a63e8;fill:none;stroke-width:1.8;margin-top:2px}
#levelOverlay .lv-lg{position:absolute;inset:0;background:#fff;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:30vh}
#levelOverlay .lv-lg img{width:80px;height:80px}

/* ===== صفحة إحصائيات النشاط (statsOverlay) — نفس تصميم ملف ahsahiat.html حرفيًا — اتجاه LTR ===== */
#statsOverlay{position:fixed;top:0;left:0;right:0;bottom:0;max-width:480px;margin:0 auto;background:#f4f5f9;z-index:9999;overflow-y:auto;direction:ltr;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a1a2e}
#statsOverlay *{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none}
#statsOverlay .hd{position:relative;height:56px;display:flex;align-items:center;justify-content:center;background:#6a5cff url('https://i.ibb.co/hRm446rn/IMG.png') center/cover no-repeat;color:#fff}
#statsOverlay .hd .bk{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:26px;font-weight:300;line-height:1;cursor:pointer;color:#fff}
#statsOverlay .hd h1{font-size:17px;font-weight:600;letter-spacing:.3px}
#statsOverlay .wrap{padding:18px 16px 30px}
#statsOverlay .tz{font-size:12px;color:#9aa0b4;margin:2px 2px 14px;text-align:center}
#statsOverlay .note{background:#ece9ff;border-radius:12px;padding:14px 16px;font-size:13px;line-height:1.7;color:#5a4fd8;font-weight:500;margin-bottom:24px}
#statsOverlay .lbl{font-size:16px;font-weight:700;margin:0 4px 14px}
#statsOverlay .card{background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(90,80,200,.06);overflow:hidden}
#statsOverlay .row{display:flex;align-items:center;justify-content:space-between;padding:18px 18px;font-size:14px}
#statsOverlay .row+.row{border-top:1px solid #f2f2f7}
#statsOverlay .row .k{color:#3c3c55}
#statsOverlay .row .v{display:flex;align-items:center;gap:8px;color:#1a1a2e;font-variant-numeric:tabular-nums}
#statsOverlay .chv{color:#c6c9d6;font-size:18px;font-weight:300}
#statsOverlay .btn{display:block;width:100%;margin:22px 0 26px;padding:15px;border:0;border-radius:12px;background:linear-gradient(90deg,#7b6cff,#6a5cff);color:#fff;font-size:16px;font-weight:600;cursor:pointer;box-shadow:0 6px 16px rgba(106,92,255,.35)}
#statsOverlay .cnt{text-align:center;padding:26px 0 20px}
#statsOverlay .cnt b{font-size:44px;font-weight:800;background:linear-gradient(180deg,#7b6cff,#5a4fd8);-webkit-background-clip:text;background-clip:text;color:transparent}
#statsOverlay .cnt span{font-size:13px;color:#9aa0b4;margin-left:6px}
#statsOverlay .info{padding:6px 18px 18px}
#statsOverlay .info .r{display:flex;justify-content:space-between;align-items:center;padding:12px 0;font-size:13px}
#statsOverlay .info .r .k{color:#9aa0b4}
#statsOverlay .info .r .v{color:#1a1a2e;font-weight:500}
#statsOverlay .info .rng{font-size:14px;color:#1a1a2e;padding-top:6px;font-variant-numeric:tabular-nums}
#statsOverlay .st-lg{position:absolute;inset:0;background:#fff;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:30vh}
#statsOverlay .st-lg img{width:80px;height:80px}

/* ===== شاشة تحميل مركز خدمة العملاء — نفس شاشة تحميل التوثيق والقسيمة ===== */
#supLg{position:fixed;inset:0;max-width:480px;margin:0 auto;background:#fff;z-index:9999;display:none;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:30vh}
#supLg img{width:80px;height:80px}
`;
var st=document.createElement('style');st.id='accountOverlayStyle';st.textContent=css;document.head.appendChild(st);

var html=`
<div class="ac-header">
  <div class="ac-top">
    <div class="ac-top-icons">
      <button type="button" id="acThemeBtn" class="ac-plain" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg></button>
      <button type="button" id="acLangBtn" class="ac-plain" aria-controls="langSheet" aria-expanded="false"><img src="https://gulfxdl.com/assets/language-Bymc3Lbd.png" alt=""></button>
    </div>
    <div class="ac-settings" id="acSettings">
      <img src="https://gulfxdl.com/assets/setting-DQ3FSC7i.png" alt="settings">
    </div>
  </div>
  <div class="ac-profile">
    <div class="ac-avatar-wrap">
      <button type="button" id="acPhotoBtn" class="ac-plain" style="width:100%;height:100%;border-radius:50%">
      <img id="acAvatar" src="`+GH+`avatar-CZjm-vGp.png" alt="">
      <div class="ac-cam"><svg viewBox="0 0 24 24"><path d="M9 3L7.2 5H4a2 2 0 00-2 2v11a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2h-3.2L15 3H9zm3 15a5 5 0 110-10 5 5 0 010 10z"/></svg></div>
      </button>
      <input id="acPhotoInput" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden>
    </div>
    <div class="ac-email"><span id="acEmail">—</span> <span class="ac-vip">VIP 0</span></div>
  </div>
</div>

<div class="ac-card">
  <div class="ac-ids-row">
    <div class="ac-id-group">
      <span class="ac-row-label">UID</span>
      <span class="ac-row-val" id="acUidValue">—</span>
      <button type="button" id="acCopyUid" class="ac-plain ac-copy" disabled><svg aria-hidden="true" viewBox="0 0 24 24" fill="#8A8F9C"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    </div>
    <div class="ac-id-group rtl">
      <span class="ac-row-label">رمز الدعوة</span>
      <span class="ac-row-val" id="acReferralValue">—</span>
      <button type="button" id="acCopyCode" class="ac-plain ac-copy" disabled><svg aria-hidden="true" viewBox="0 0 24 24" fill="#8A8F9C"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
    </div>
  </div>
  <div class="ac-divider"></div>
  <div class="ac-assets-row">
    <div class="ac-assets-label">
      <span>إجمالي الأصول</span>
      <svg id="acEye" viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/></svg>
    </div>
    <div class="ac-assets-info">
      <span>معلومات الأصول</span>
      <svg viewBox="0 0 24 24"><path d="M14 6l-6 6 6 6"/></svg>
    </div>
  </div>
  <div class="ac-balance" id="acBal">$0.00</div>
</div>

<div class="ac-actions">
  <button type="button" class="ac-action" id="acTxHistory" aria-haspopup="dialog" style="background:none;border:0;font:inherit">
    <span class="ac-action-ic"><img src="`+GH+`Shajjs.png" alt=""></span>
    <span class="ac-action-tx">سجل تغييرات الحساب</span>
  </button>
  <div class="ac-action">
    <div class="ac-action-ic"><img src="`+GH+`Ozbsjjz.png" alt="اتفاقية الاستثمار التلقائي"></div>
    <div class="ac-action-tx">اتفاقية الاستثمار التلقائي</div>
  </div>
  <button type="button" class="ac-action" id="acWheel">
    <span class="ac-action-ic"><img src="https://gulfxdl.com/assets/draw-light-Ddf7eLEI.png" alt=""></span>
    <span class="ac-action-tx">عجلة الحظ</span>
  </button>
  <button type="button" class="ac-action" id="acInvite" aria-controls="acTeamPanel" aria-expanded="false">
    <span class="ac-action-ic"><img src="`+GH+`Isbshsh.png" alt=""></span>
    <span class="ac-action-tx">دعوة الأصدقاء</span>
  </button>
</div>

<div class="ac-menu">
  <div class="ac-item" id="acVerify">
    <div class="ac-item-ic"><img src="`+GH+`Nzosknznz.png" alt="توثيق الهوية"></div>
    <div class="ac-item-tx">توثيق الهوية</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <div class="ac-item" id="acCoupon">
    <div class="ac-item-ic"><img src="`+GH+`Kzkzjjz.png" alt="قسيمة"></div>
    <div class="ac-item-tx">قسيمة</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <div class="ac-item" id="acLevel">
    <div class="ac-item-ic"><img src="`+GH+`Zjisjzhbz.png" alt="مستواي"></div>
    <div class="ac-item-tx">مستواي</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <div class="ac-item" id="acStats">
    <div class="ac-item-ic"><img src="`+GH+`ZnjJajaj.png" alt="إحصائيات النشاط"></div>
    <div class="ac-item-tx">إحصائيات النشاط</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <div class="ac-item" id="acSupport">
    <div class="ac-item-ic"><img src="`+GH+`Zbjakskjz.png" alt="مركز خدمة العملاء"></div>
    <div class="ac-item-tx">مركز خدمة العملاء</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <a class="ac-item" style="text-decoration:none" href="https://bucket.appilix.com/app-apk-0dabcfbacff1404fbfc7048b1c0e27fe-1796145244.apk">
    <div class="ac-item-ic"><img src="`+GH+`Jzjzjfhhh.png" alt="تحميل التطبيق"></div>
    <div class="ac-item-tx">تحميل التطبيق</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </a>
  <div class="ac-item">
    <div class="ac-item-ic"><img src="`+GH+`Nzjsiskjs.png" alt="تسجيل الخروج"></div>
    <div class="ac-item-tx">تسجيل الخروج</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
</div>
<div id="acStatus" class="ac-status" role="status" aria-live="polite"></div>
`;

var overlay=document.createElement('div');
overlay.id='accountOverlay';
overlay.innerHTML=html;
document.body.appendChild(overlay);
overlay.querySelector('#acTxHistory').addEventListener('click',function(){
  if(typeof window.__openFxTxHistory==='function')window.__openFxTxHistory();
});

// Eye toggle
var acEye=document.getElementById('acEye'),acBal=document.getElementById('acBal'),acHid=false,acReal=acBal.textContent;
acEye.addEventListener('click',function(){acHid=!acHid;acBal.textContent=acHid?'***':acReal;});

// Account enhancements. Existing account sections below are left intact.
var accountActive=true, profile=null, stopAuth=null, stopUser=null, attemptedCode='';
var wheelLoad=null, wheelController=new AbortController();
var acThemeCSS=`
html.fx-dark{background:#191922;color-scheme:dark}
html.fx-dark body,html.fx-dark body>.container,html.fx-dark #accountOverlay{background:#20212c;color:#f4f2ff}
html.fx-dark .navbar,html.fx-dark .gbtn,html.fx-dark .scard,html.fx-dark .ccard,
html.fx-dark #accountOverlay :is(.ac-card,.ac-actions,.ac-menu,.ac-lang-panel){background:#2a2b39;border-color:#38394a;color:#f4f2ff}
html.fx-dark :is(.gbtn .tx,.sec-t,.scard .tk,.scard .pr,.ccard .ex,.navbar .nitem.on),
html.fx-dark #accountOverlay :is(.ac-row-val,.ac-action-tx,.ac-item-tx){color:#f4f2ff}
html.fx-dark #accountOverlay .ac-header{background:linear-gradient(180deg,#483991,#5845a0,#6553ac)}
html.fx-dark #accountOverlay :is(.ac-divider,.ac-action-ic){background:#39384c}
html.fx-dark #accountOverlay :is(.ac-row-label,.ac-assets-label,.ac-assets-info){color:#c2bfd2}
html.fx-dark #accountOverlay .ac-item{border-color:#38394a}
html.fx-dark #accountOverlay .ac-balance{color:#bdb2ff}
html.fx-dark #accountOverlay .ac-copy{color:#d4caff}
`;
// The home shell removes injected elements on tab exit. Keep the shared theme
// rules in the existing main stylesheet so the color still applies on Home.
var homeStyle=Array.from(document.head.querySelectorAll('style')).find(function(el){return el!==st;});
if(homeStyle&&!homeStyle.dataset.fxAccountTheme){homeStyle.appendChild(document.createTextNode(acThemeCSS));homeStyle.dataset.fxAccountTheme='1';}
if(!homeStyle)st.appendChild(document.createTextNode(acThemeCSS));
var acRead=function(key){try{return localStorage.getItem(key);}catch(e){return null;}};
var acStore=function(key,value){try{localStorage.setItem(key,value);}catch(e){}};
var acLang=window.fxLanguage?fxLanguage.code():(acRead('fx_lang')||'ar');
var acEnglish=['Referral code','Total assets','Asset details','Account change history','Auto-invest agreement','Lucky Wheel','Invite friends','Identity verification','Coupon','My level','Activity statistics','Customer support','Download app','Sign out'];
var acLabels=Array.from(overlay.querySelectorAll('.ac-id-group.rtl .ac-row-label,.ac-assets-label span,.ac-assets-info span,.ac-action-tx,.ac-item-tx'));
var acArabic=acLabels.map(function(n){return n.textContent;});
var acById=function(id){return overlay.querySelector('#'+id);};
var acIsAr=function(){return acLang==='ar';};
var acText=function(ar,en){return acIsAr()?ar:en;};
var acThemeBtn=acById('acThemeBtn'), acLangBtn=acById('acLangBtn'), acPhotoBtn=acById('acPhotoBtn');
var acEmail=acById('acEmail'), acAvatar=acById('acAvatar'), acUid=acById('acUidValue'), acCode=acById('acReferralValue');
var acDefaultAvatar=acAvatar.src, acStatus=acById('acStatus'), statusTimer;
var homeAvatar=document.querySelector('#avatarBtn img'), homeAvatarDefault=homeAvatar&&homeAvatar.dataset.fxOriginalAvatar;
if(homeAvatar&&homeAvatarDefault==null){homeAvatarDefault=homeAvatar.getAttribute('src')||'';homeAvatar.dataset.fxOriginalAvatar=homeAvatarDefault;}
function showAccountStatus(ar,en){
  clearTimeout(statusTimer);acStatus.textContent=acText(ar,en);acStatus.classList.add('ac-visible');
  statusTimer=setTimeout(function(){acStatus.classList.remove('ac-visible');acStatus.textContent='';},3300);
}
function labelControl(node,ar,en){var label=acText(ar,en);node.setAttribute('aria-label',label);node.title=label;}
function applyAccountLanguage(){
  overlay.lang=acLang;overlay.dir=/^(ar|fa|ur)$/.test(acLang)?'rtl':'ltr';
  acLabels.forEach(function(n,i){n.textContent=window.fxLanguage?fxLanguage.text(acArabic[i]):(acIsAr()?acArabic:acEnglish)[i];});
  labelControl(acThemeBtn,'الوضع الداكن','Dark mode');labelControl(acLangBtn,'اللغة','Language');if(window.fxLanguage)acLangBtn.title=acLangBtn.ariaLabel=fxLanguage.text('اللغة');
  labelControl(acPhotoBtn,'تغيير الصورة الشخصية','Change profile photo');
  labelControl(acById('acCopyUid'),'نسخ معرّف الحساب','Copy account UID');
  labelControl(acById('acCopyCode'),'نسخ رمز الدعوة','Copy referral code');
  labelControl(acById('acSettings'),'الإعدادات','Settings');
  if(profile)acEmail.textContent=profile.user.email||acText('لا يوجد بريد إلكتروني','No email address');
  overlay.dispatchEvent(new CustomEvent('fx:account-language',{detail:overlay.lang}));
}
function applyAccountTheme(dark){
  document.documentElement.classList.toggle('fx-dark',dark);acThemeBtn.setAttribute('aria-pressed',String(dark));
}
applyAccountTheme(acRead('fx_theme')==='dark');
applyAccountLanguage();
acThemeBtn.addEventListener('click',function(){var dark=!document.documentElement.classList.contains('fx-dark');acStore('fx_theme',dark?'dark':'light');applyAccountTheme(dark);});
function onAccountLanguage(e){acLang=e.detail;applyAccountLanguage();}
window.addEventListener('fx:language',onAccountLanguage);
acLangBtn.addEventListener('click',function(){if(window.__openFxLanguage)window.__openFxLanguage(this);});
async function acCopy(text){
  if(!text)throw new Error('empty');
  try{if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){await navigator.clipboard.writeText(text);return;}}catch(e){}
  var box=document.createElement('textarea'),before=document.activeElement;box.value=text;box.readOnly=true;
  box.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.appendChild(box);
  try{box.focus();box.select();box.setSelectionRange(0,text.length);if(!document.execCommand('copy'))throw new Error('copy');}
  finally{box.remove();if(before&&before.isConnected)before.focus({preventScroll:true});}
}
[[acById('acCopyUid'),acUid],[acById('acCopyCode'),acCode]].forEach(function(pair){
  pair[0].addEventListener('click',async function(){
    try{await acCopy(pair[1].textContent);showAccountStatus('تم النسخ','Copied');}
    catch(e){showAccountStatus('تعذّر النسخ. يمكنك تحديد النص ونسخه يدويًا.','Copy failed. You can select and copy the text manually.');}
  });
});
function setValue(node,btn,value){node.textContent=value||'—';btn.disabled=!value;}
var teamStyle=`
#accountOverlay #acTeamPanel{--tm-bg:#F5F6FA;--tm-card:#fff;--tm-text:#1a1a1a;--tm-muted:#626779;--tm-line:#ECEEF4;--tm-soft:#EEE9FB;--tm-accent:#5546B1;--tm-action:#6355C6;--tm-head-text:#22184e;--tm-header:linear-gradient(180deg,#8B7FE8 0%,#9B8FF0 50%,#A99EF5 100%);--tm-shadow:0 4px 16px rgba(0,0,0,.06);position:fixed;inset:0;z-index:15;max-width:480px;margin:0 auto;overflow:auto;overscroll-behavior:contain;background:var(--tm-bg);color:var(--tm-text);font-family:inherit;color-scheme:light}
html.fx-dark #accountOverlay #acTeamPanel{--tm-bg:#20212c;--tm-card:#2a2b39;--tm-text:#f4f2ff;--tm-muted:#c2bfd2;--tm-line:#38394a;--tm-soft:#39384c;--tm-accent:#bdb2ff;--tm-action:#6355C6;--tm-head-text:#fff;--tm-header:linear-gradient(180deg,#483991,#5845a0,#6553ac);--tm-shadow:0 4px 16px rgba(0,0,0,.2);color-scheme:dark}
#accountOverlay #acTeamPanel[hidden],#accountOverlay #acTeamPanel [hidden]{display:none!important}
#accountOverlay #acTeamPanel,#accountOverlay #acTeamPanel *,#accountOverlay #acInvite{box-sizing:border-box}
#accountOverlay #acInvite{font:inherit;border:0;background:none;color:inherit;width:100%}
#accountOverlay #acTeamPanel .tmin{min-height:100%;padding-bottom:calc(24px + env(safe-area-inset-bottom,0px))}
#accountOverlay #acTeamPanel .tmt{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:calc(16px + env(safe-area-inset-top,0px)) 16px 46px;background:var(--tm-header);color:var(--tm-head-text)}
#accountOverlay #acTeamPanel .tmt h1{flex:1;margin:0;text-align:center;font-size:20px;line-height:1.4;font-weight:800}
#accountOverlay #acTeamPanel .tmb,#accountOverlay #acTeamPanel .tmsp{width:44px;height:44px;flex:0 0 44px}
#accountOverlay #acTeamPanel .tmb{order:-1;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.4);border-radius:12px;color:inherit;background:rgba(255,255,255,.23);font:inherit;font-size:24px;cursor:pointer}
#accountOverlay #acTeamPanel .tmsp{order:1}
#accountOverlay #acTeamPanel .tm-card,#accountOverlay #acTeamPanel .lvbox{background:var(--tm-card);border:1px solid var(--tm-line);border-radius:14px;box-shadow:var(--tm-shadow)}
#accountOverlay #acTeamPanel .tm-card{position:relative;margin:-28px 16px 0;padding:16px}
#accountOverlay #acTeamPanel .rql{margin:12px 0 7px;font-size:14px;font-weight:700}
#accountOverlay #acTeamPanel .rql:first-child{margin-top:0}
#accountOverlay #acTeamPanel .rqf{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 10px;background:var(--tm-bg);border:1px solid var(--tm-line);border-radius:12px;direction:ltr;text-align:left}
#accountOverlay #acTeamPanel .rqf b{font-size:17px;font-weight:800;letter-spacing:1.5px;color:var(--tm-accent)}
#accountOverlay #acTeamPanel .rqlink{flex:1;min-width:0;overflow-wrap:anywhere;font-size:13px;font-weight:600}
#accountOverlay #acTeamPanel .rqf :is(b,.rqlink){user-select:text}
#accountOverlay #acTeamPanel .rqc{flex:0 0 38px;min-height:38px;border:0;border-radius:8px;background:var(--tm-soft);color:var(--tm-accent);font:inherit;font-size:20px;line-height:1;cursor:pointer}
#accountOverlay #acTeamPanel button:disabled{opacity:.45;cursor:default}
#accountOverlay #acTeamPanel button:focus-visible{outline:2px solid var(--tm-accent);outline-offset:2px}
#accountOverlay #acTeamPanel .rqq{width:178px;max-width:100%;margin:14px auto 0;padding:7px;border:1px solid var(--tm-line);border-radius:12px;background:#fff}
#accountOverlay #acTeamPanel .rqq canvas{display:block;width:100%}
#accountOverlay #acTeamPanel .rqh{margin:10px 0 0;text-align:center;font-size:13px;color:var(--tm-muted);line-height:1.7}
#accountOverlay #acTeamPanel [data-team-status]:empty,#accountOverlay #acTeamPanel [data-team-referrer]:empty{display:none}
#accountOverlay #acTeamPanel .rqbtn{display:block;width:100%;min-height:44px;margin:12px 0 0;padding:10px;border:0;border-radius:12px;background:var(--tm-action);color:#fff;font:inherit;font-size:14px;font-weight:800;cursor:pointer}
#accountOverlay #acTeamPanel .lvwrap{margin:14px 16px 0;direction:ltr}
#accountOverlay #acTeamPanel .lvbox{overflow:hidden}
#accountOverlay #acTeamPanel .lvhead,#accountOverlay #acTeamPanel .ac-team-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;gap:4px;padding:12px;font-size:13px}
#accountOverlay #acTeamPanel .lvhead{background:var(--tm-soft);color:var(--tm-muted);font-weight:800}
#accountOverlay #acTeamPanel .ac-team-row{border-top:1px solid var(--tm-line);font-variant-numeric:tabular-nums}
#accountOverlay #acTeamPanel :is(.lvhead,.ac-team-row) span:first-child{text-align:left;overflow-wrap:anywhere}
#accountOverlay #acTeamPanel :is(.lvhead,.ac-team-row) span:nth-child(2){text-align:center;overflow-wrap:anywhere}
#accountOverlay #acTeamPanel :is(.lvhead,.ac-team-row) span:last-child{text-align:right;overflow-wrap:anywhere}
#accountOverlay #acTeamPanel .ac-team-row span:nth-child(2){color:var(--tm-accent);font-weight:800}
#accountOverlay #acTeamPanel .ac-team-row span:last-child,#accountOverlay #acTeamPanel .lvnd,#accountOverlay #acTeamPanel .lvmore{color:var(--tm-muted)}
#accountOverlay #acTeamPanel .lvnd,#accountOverlay #acTeamPanel .lvmore{padding:14px 10px;text-align:center;font-size:13px}
`;
st.appendChild(document.createTextNode(teamStyle));
var team=document.createElement('section');
team.id='acTeamPanel';team.hidden=true;team.dir='rtl';team.lang='ar';team.setAttribute('aria-labelledby','acTeamTitle');
team.innerHTML=`<div class="tmin"><div class="tmt"><div class="tmsp"></div><h1 id="acTeamTitle">نظام مكافأة المنصة</h1><button class="tmb" type="button" aria-label="رجوع">→</button></div>
<div class="tm-card"><div class="rql">رمز الإحالة الخاص بي</div><div class="rqf"><b data-team-code>—</b><button class="rqc" data-copy="code" type="button" aria-label="نسخ الرمز" disabled>⧉</button></div>
<div class="rql">رابط الإحالة الخاص بي</div><div class="rqf"><span class="rqlink" data-team-link>—</span><button class="rqc" data-copy="link" type="button" aria-label="نسخ الرابط" disabled>⧉</button></div>
<div class="rqq" hidden><canvas role="img" aria-label="رمز الاستجابة السريعة لرابط الدعوة"></canvas></div><div class="rqh">أرسل رمز الاستجابة السريعة إلى صديق للتسجيل</div><button class="rqbtn" type="button" disabled>قم بتنزيل رمز الاستجابة السريعة</button>
<div class="rqh" data-team-status role="status"></div><div class="rqh" data-team-referrer></div></div>
<div class="lvwrap"><div class="lvbox"><div class="lvhead"><span>Username <small data-team-count></small></span><span>Balance</span><span>Date</span></div><div class="lvbody"><div class="lvnd">No data available</div></div><div class="lvmore">No more records</div></div></div></div>`;
overlay.appendChild(team);
var teamInvite=acById('acInvite'), teamStop=null, teamUser=null, teamLink='';
var tq=function(q){return team.querySelector(q);};
function teamStatus(s){tq('[data-team-status]').textContent=s;}
function teamQr(url){
  var canvas=tq('canvas'), qr=qrcode(0,'M');qr.addData(url);qr.make();
  var n=qr.getModuleCount(), scale=8;canvas.width=canvas.height=(n+8)*scale;
  var ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
}
function renderTeamInvite(){
  if(team.hidden)return;
  var code=profile&&profile.verifiedInvite||'';
  var url='';if(code){var u=new URL('/register.html',location.href);u.searchParams.set('ref',code);url=u.href;}
  tq('[data-team-code]').textContent=code||'—';tq('[data-team-link]').textContent=url||'—';
  tq('[data-copy="code"]').disabled=!code;tq('[data-copy="link"]').disabled=!url;
  if(teamLink!==url){tq('.rqq').hidden=true;tq('.rqbtn').disabled=true;if(url)try{teamQr(url);tq('.rqq').hidden=false;tq('.rqbtn').disabled=false;}catch(e){teamStatus('تعذّر إعداد رمز الاستجابة السريعة. يمكنك نسخ الرابط.');}}
  teamLink=url;
  tq('[data-team-referrer]').textContent=profile&&profile.usedInviteCode?'كود الدعوة المستخدم عند التسجيل: '+profile.usedInviteCode:'';
}
function teamNumberId(value){
  if(typeof value==='number'&&(!Number.isSafeInteger(value)||value<0))return '';
  return (typeof value==='number'||typeof value==='string')&&/^[0-9]+$/.test(String(value).trim())?String(value).trim():'';
}
function teamBalance(value){
  var n=typeof value==='number'||(typeof value==='string'&&value.trim())?Number(value):0;
  return (Number.isFinite(n)?n:0).toFixed(2)+'$';
}
function renderTeamRows(rows,message){
  var list=tq('.lvbody');list.replaceChildren();tq('[data-team-count]').textContent=rows?'('+rows.length+')':'';
  tq('.lvmore').hidden=!rows;
  if(!rows||!rows.length){var e=document.createElement('div');e.className='lvnd';e.textContent=message||'No data available';list.appendChild(e);return;}
  rows.forEach(function(r){
    var row=document.createElement('div');row.className='ac-team-row';
    var dt=r.joinedAt&&typeof r.joinedAt.toDate==='function'?r.joinedAt.toDate().toLocaleDateString('ar'): '—';
    [r.numberId||'—',teamBalance(r.balance),dt].forEach(function(value,index){var span=document.createElement('span');span.textContent=value;if(index===0&&!r.numberId)span.title='رقم المستخدم غير متاح';row.appendChild(span);});list.appendChild(row);
  });
}
function stopTeam(){if(teamStop){teamStop();teamStop=null;}teamUser=null;}
function bindTeam(){
  if(team.hidden)return;
  var p=profile;if(teamUser===p&&p)return;
  stopTeam();teamUser=p;
  if(!p){renderTeamRows(null,'سجّل الدخول لعرض فريقك.');return;}
  renderTeamRows(null,'جارٍ تحميل الفريق…');
  var fs=p.fs, target=fs.query(fs.collection(p.db,'fxReferralLinks'),fs.where('referrer','==',p.user.uid));
  teamStop=fs.onSnapshot(target,function(s){if(team.hidden||profile!==p)return;var rows=s.docs.map(function(d){var data=d.data();return {numberId:teamNumberId(data.numberId),balance:data.balance,joinedAt:data.joinedAt};});rows.sort(function(a,b){return (b.joinedAt?.toMillis?.()||0)-(a.joinedAt?.toMillis?.()||0);});renderTeamRows(rows);},function(){if(!team.hidden&&profile===p)renderTeamRows(null,'تعذّر تحميل الفريق. تحقّق من الاتصال وقواعد Firestore.');});
}
function closeTeam(){team.hidden=true;teamInvite.setAttribute('aria-expanded','false');stopTeam();}
teamInvite.addEventListener('click',function(){team.hidden=false;team.scrollTop=0;teamInvite.setAttribute('aria-expanded','true');teamStatus(profile&&profile.inviteFailed?'تعذّر تفعيل رمز الدعوة.':'');renderTeamInvite();bindTeam();tq('.tmb').focus();});
tq('.tmb').addEventListener('click',function(){closeTeam();teamInvite.focus();});
team.addEventListener('keydown',function(e){if(e.key==='Escape'){e.stopPropagation();closeTeam();teamInvite.focus();}});
team.querySelectorAll('[data-copy]').forEach(function(button){button.addEventListener('click',async function(){try{await acCopy(button.dataset.copy==='link'?teamLink:profile&&profile.verifiedInvite);teamStatus('تم النسخ');}catch(e){teamStatus('تعذّر النسخ. يمكنك تحديد النص ونسخه يدويًا.');}});});
tq('.rqbtn').addEventListener('click',function(){if(!teamLink||this.disabled)return;var a=document.createElement('a');a.download='referral-qr.png';a.href=tq('canvas').toDataURL('image/png');a.click();});
/* QR Code Generator for JavaScript, Copyright (c) 2009 Kazuhiko Arase.
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE. */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(o*r,n*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)};

function updateProfileAvatar(src){acAvatar.src=src||acDefaultAvatar;if(homeAvatar&&homeAvatarDefault)homeAvatar.src=src||homeAvatarDefault;}
function safeAvatar(src){return typeof src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(src)&&src.length<=90000?src:'';}
function authPhoto(user){try{var u=new URL(user.photoURL);return u.protocol==='https:'?u.href:'';}catch(e){return '';}}
function validOwnCode(value){return typeof value==='string'&&/^[A-Z0-9]{1,7}$/.test(value);}
function validUsedCode(value){return validOwnCode(value)||(typeof value==='string'&&(/^[A-Z0-9]{8}$/.test(value)||/^[A-F0-9]{16}$/.test(value)));}
async function makeCodes(uid){
  var candidates=new Set(), space=36**7;
  for(var round=0;round<4;round++){
    var bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('FXTEM-referral:v2:'+round+':'+uid)));
    for(var i=0;i+6<=bytes.length;i+=6){
      var n=0;for(var j=i;j<i+6;j++)n=n*256+bytes[j];
      var code=(n%space).toString(36).toUpperCase().padStart(7,'0');
      if(/[A-Z]/.test(code)&&/[0-9]/.test(code))candidates.add(code);
    }
  }
  return Array.from(candidates);
}
async function verifyAccountInvite(p){
  var fs=p.fs, db=p.db, uid=p.user.uid, generated=await makeCodes(uid);
  return fs.runTransaction(db,async function(tx){
    var d=(await tx.get(p.ref)).data()||{};
    var registered=validOwnCode(d.referralCode)?d.referralCode:'';
    var candidates=Array.from(new Set([registered].concat(generated).filter(Boolean)));
    for(var i=0;i<candidates.length;i++){
      var code=candidates[i], index=fs.doc(db,'fxReferralCodes',code), entry=await tx.get(index);
      if(entry.exists()&&entry.data().uid!==uid)continue;
      if(!entry.exists()&&!generated.includes(code))continue;
      if(!entry.exists())tx.set(index,{uid:uid,createdAt:fs.serverTimestamp()});
      // Leave any legacy index in place so previously shared links can still resolve it.
      if(registered!==code)tx.set(p.ref,{referralCode:code},{merge:true});
      return code;
    }
    throw new Error('invite/code-unavailable');
  });
}
function renderProfile(p,data){
  if(profile!==p||!accountActive)return;
  var nid=data.numberId==null?'':String(data.numberId);
  setValue(acUid,acById('acCopyUid'),nid);
  p.usedInviteCode=validUsedCode(data.usedInviteCode)?data.usedInviteCode:'';
  renderTeamInvite();
  var b=Number(data.balance||0);acReal=Number.isFinite(b)?'$'+b.toFixed(2):'—';acBal.textContent=acHid?'***':acReal;
  updateProfileAvatar(safeAvatar(data.acProfilePhoto)||authPhoto(p.user));
  if(attemptedCode!==p.user.uid){
    attemptedCode=p.user.uid;
    verifyAccountInvite(p).then(function(code){
      if(profile!==p||!accountActive)return;
      p.verifiedInvite=code;setValue(acCode,acById('acCopyCode'),code);renderTeamInvite();
    },function(){
      if(profile!==p||!accountActive)return;
      p.inviteFailed=true;
      if(!team.hidden)teamStatus('تعذّر تفعيل رمز الدعوة. تحقّق من الاتصال وقواعد Firestore.');
      showAccountStatus('تعذّر تفعيل رمز الدعوة.','Could not activate the referral code.');
    });
  }
}
var acFile=acById('acPhotoInput'), savingPhoto=false;
acPhotoBtn.addEventListener('click',function(){acFile.click();});
async function resizeAvatar(file){
  if(!/^image\/(jpe?g|png|webp|gif|avif)$/i.test(file.type)||file.size>15*1024*1024)throw new Error('type');
  var url=URL.createObjectURL(file);
  try{
    var img=new Image();await new Promise(function(done,fail){img.onload=done;img.onerror=fail;img.src=url;});
    var side=Math.min(img.naturalWidth,img.naturalHeight);if(!side)throw new Error('image');
    var canvas=document.createElement('canvas');canvas.width=canvas.height=224;
    var ctx=canvas.getContext('2d');ctx.fillStyle='#eee9fb';ctx.fillRect(0,0,224,224);
    ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,224,224);
    var src=canvas.toDataURL('image/jpeg',.82);if(!safeAvatar(src))src=canvas.toDataURL('image/jpeg',.55);
    if(!safeAvatar(src))throw new Error('image');return src;
  }finally{URL.revokeObjectURL(url);}
}
acFile.addEventListener('change',async function(){
  var file=acFile.files[0];acFile.value='';if(!file||savingPhoto)return;
  var p=profile;if(!p){showAccountStatus('سجّل الدخول أولًا.','Sign in first.');return;}
  savingPhoto=true;acPhotoBtn.disabled=true;
  try{
    var photo=await resizeAvatar(file);if(!accountActive||profile!==p)return;
    await p.fs.setDoc(p.ref,{acProfilePhoto:photo},{merge:true});
    if(accountActive&&profile===p)showAccountStatus('تم حفظ الصورة','Photo saved');
  }catch(e){if(accountActive)showAccountStatus('تعذّر حفظ الصورة. اختر صورة مدعومة أقل من 15 ميغابايت.','Could not save the photo. Use a supported image under 15 MB.');}
  finally{savingPhoto=false;acPhotoBtn.disabled=false;}
});
(async function bindAccountFirebase(){
  var sdk='https://www.gstatic.com/firebasejs/12.18.0/';
  try{
    var m=await Promise.all([import(sdk+'firebase-app.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js')]);
    var app;
    for(var i=0;i<40&&accountActive;i++){
      try{app=m[0].getApp();break;}catch(e){await new Promise(function(r){setTimeout(r,250);});}
    }
    if(!accountActive)return;
    if(!app)throw new Error('Firebase app not initialized by homepage');
    var auth=m[1].getAuth(app), fs=m[2], db=fs.getFirestore(app);
    stopAuth=m[1].onAuthStateChanged(auth,function(user){
      if(stopUser){stopUser();stopUser=null;}profile=null;attemptedCode='';
      setValue(acUid,acById('acCopyUid'),'');setValue(acCode,acById('acCopyCode'),'');
      acReal='—';acBal.textContent=acHid?'***':acReal;
      acEmail.textContent=user?(user.email||acText('لا يوجد بريد إلكتروني','No email address')):acText('غير مسجّل الدخول','Not signed in');
      updateProfileAvatar(user?authPhoto(user):'');
      if(!user||!accountActive){renderTeamInvite();bindTeam();return;}
      var p={app:app,user:user,fs:fs,db:db,ref:fs.doc(db,'users',user.uid)};profile=p;renderTeamInvite();bindTeam();
      stopUser=fs.onSnapshot(p.ref,function(s){renderProfile(p,s.data()||{});},function(){if(accountActive&&profile===p)showAccountStatus('تعذّر تحميل بيانات الحساب.','Could not load account data.');});
    });
  }catch(e){if(accountActive)showAccountStatus('تعذّر الاتصال ببيانات الحساب.','Could not connect to account data.');}
})();
var acWheel=acById('acWheel');
acWheel.addEventListener('click',async function(){
  if(wheelLoad)return;
  if(typeof overlay.fxOpenWheel==='function'){overlay.fxOpenWheel();return;}
  acWheel.setAttribute('aria-busy','true');
  wheelLoad=(async function(){
    try{
      var url=new URL('luck-wheel.js',document.baseURI);
      var response=await fetch(url,{signal:wheelController.signal,credentials:'same-origin'});
      if(!response.ok)throw new Error('Load');
      var text=await response.text();if(!accountActive||!overlay.isConnected)return;
      var script=document.createElement('script');script.textContent=text+'\n//# sourceURL='+url.href;
      overlay.appendChild(script);
      if(typeof overlay.fxOpenWheel!=='function'){script.remove();throw new Error('Mount');}
      overlay.fxOpenWheel();
    }catch(e){if(accountActive)showAccountStatus('تعذّر فتح عجلة الحظ. حاول مرة أخرى.','Could not open the Lucky Wheel. Try again.');}
    finally{wheelLoad=null;acWheel.removeAttribute('aria-busy');}
  })();
  await wheelLoad;
});
overlay.fxWheelContext={getProfile:function(){return profile;},copy:acCopy};
if(typeof window.__regCleanup==='function')window.__regCleanup(function(){
  accountActive=false;closeTeam();window.removeEventListener('fx:language',onAccountLanguage);wheelController.abort();clearTimeout(statusTimer);if(stopAuth)stopAuth();if(stopUser)stopUser();
  if(typeof overlay.fxDestroyWheel==='function')overlay.fxDestroyWheel();
});

// Action buttons feedback
document.querySelectorAll('#accountOverlay .ac-action, #accountOverlay .ac-item').forEach(function(b){
  b.addEventListener('click',function(){
    b.style.transform='scale(.97)';setTimeout(function(){b.style.transform='';},120);
  });
});

// زرار الرجوع في صفحة التوثيق: يقفل الـ Overlay ويرجع للبروفايل
window.closeVerify=function(){var vo=document.getElementById('verifyOverlay');if(vo)vo.style.display='none';};

var refreshVerify=null;
function verifyText(s){return window.fxLanguage?fxLanguage.text(s):s;}
function showVerifyView(vo,view,message){
  vo.querySelector('.vf-message').textContent=verifyText(message||'');
  vo.querySelector('#au').classList.toggle('on',view==='auth');
  vo.setAttribute('data-verify-view',view);
  if(view!=='form')vo.scrollTop=0;
}
var verifyHtml=`
<div class="vf-state"><span class="vf-spin" aria-hidden="true"></span><span class="vf-message" role="status" aria-live="polite"></span><button type="button" class="vf-retry">إعادة المحاولة</button></div>
<div class="au" id="au"><div class="box"><h2 id="aT">تسجيل الدخول</h2><div class="er" id="aE"></div><input type="email" id="aEm" placeholder="البريد الإلكتروني"><input type="password" id="aPw" placeholder="كلمة السر"><button onclick="doAuth()" id="aB">دخول</button><div class="sw" onclick="tog()" id="aS">ليس لديك حساب؟ إنشاء حساب</div></div></div>
<div class="vf-form">
<div class="hd"><span class="bk" onclick="closeVerify()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></span><div class="bg"></div><div class="t">توثيق الهوية</div></div>
<div class="card">
<div class="row" onclick="openSh('cOv')" id="rC"><span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg></span><span class="vl" id="cVal">United States</span><span class="ar"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></div>
<div class="row"><span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></svg></span><input id="nm" placeholder="يرجى إدخال الاسم"></div>
<div class="row" onclick="openSh('dOv')" id="rD"><span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16.5c.8-1.5 1.8-2.2 3-2.2s2.2.7 3 2.2M14 9h5M14 12.5h5M14 16h3"/></svg></span><span class="lb" id="dVal">يرجى اختيار نوع الوثيقة</span><span class="ar"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></div>
<div class="row"><span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg></span><input id="idn" placeholder="يرجى إدخال رقم بطاقة الهوية"></div>
</div>
<div class="sec">صورة بطاقة الهوية</div>
<label class="up" id="uF"><input type="file" accept="image/*" onchange="prev(this,'fImg')"><div class="fr"><span class="c c1"></span><span class="c c2"></span><span class="c c3"></span><span class="c c4"></span><img id="fImg" src="https://gulfxdl.com/assets/idImg1-light-BjGturpJ.png"></div><p>يرجى رفع صورة بطاقة الهوية من الوجه الأمامي</p></label>
<label class="up" id="uB"><input type="file" accept="image/*" onchange="prev(this,'bImg')"><div class="fr"><span class="c c1"></span><span class="c c2"></span><span class="c c3"></span><span class="c c4"></span><img id="bImg" src="https://gulfxdl.com/assets/idImg2-light-D2XNgiST.png"></div><p>يرجى رفع صورة بطاقة الهوية من الوجه الخلفي</p></label>
<button class="btn" id="sB" onclick="sub()">إرسال</button>
<div class="ov" id="cOv" onclick="closeSh('cOv')"><div class="sh" onclick="event.stopPropagation()"><div class="hd2"><span>يرجى اختيار الجنسية</span><span class="x" onclick="closeSh('cOv')"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span></div><input class="sr" id="cSr" placeholder="بحث..." oninput="render()"><div id="cList"></div></div></div>
<div class="ov" id="dOv" onclick="closeSh('dOv')"><div class="sh" onclick="event.stopPropagation()"><div class="hd2"><span>يرجى اختيار نوع الوثيقة</span><span class="x" onclick="closeSh('dOv')"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span></div><div id="dList"></div></div></div>
</div>
`;

function injectVerifyOverlay(){
  var vo=document.createElement('div');
  vo.id='verifyOverlay';
  vo.innerHTML=verifyHtml;
  showVerifyView(vo,'loading');
  vo.querySelector('.vf-retry').addEventListener('click',function(){
    if(refreshVerify)refreshVerify();else startVerify(vo);
  });
  document.body.appendChild(vo);if(window.fxLanguage)fxLanguage.track(vo);
  startVerify(vo);
}

function startVerify(vo){
  showVerifyView(vo,'loading');
  initVerify(vo).catch(function(){
    showVerifyView(vo,'error','تعذّر الاتصال للتحقق من حالة بياناتك');
  });
}

async function initVerify(vo){
const {initializeApp}=await import("https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js");
const {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword}=await import("https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js");
const {getFirestore,doc,setDoc,onSnapshot}=await import("https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js");

const app=initializeApp({apiKey:"AIzaSyBvzfJOOjRFZnTgTUrwEZQPr8Ba7zKKlNg",authDomain:"hhhxh-5ebe4.firebaseapp.com",projectId:"hhhxh-5ebe4",storageBucket:"hhhxh-5ebe4.firebasestorage.app",messagingSenderId:"79243000696",appId:"1:79243000696:web:ee0fb2d2ccce791954e68d",measurementId:"G-08BR6LN6PT"});
const auth=getAuth(app),db=getFirestore(app);
window.Cs=["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominica","Dominican Republic","DR Congo","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Turkey","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];
window.Ds=["بطاقة الهوية","جواز السفر","رخصة القيادة"];window.cSel=Cs.indexOf("United States");window.dSel=-1;window.fD="";window.bD="";window.lock=false;window.uid=null;window.subd=false;
const CK='<span class="ck"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg></span>';
window.render=function(){var q=(document.getElementById('cSr').value||'').toLowerCase(),h='';Cs.forEach(function(c,i){if(!q||c.toLowerCase().includes(q))h+='<div class="opt'+(i==cSel?' sel':'')+'" onclick="pickC('+i+')"><span>'+c+'</span>'+(i==cSel?CK:'')+'</div>'});document.getElementById('cList').innerHTML=h;
var h2='';Ds.forEach(function(d,i){h2+='<div class="opt'+(i==dSel?' sel':'')+'" onclick="pickD('+i+')"><span>'+d+'</span>'+(i==dSel?CK:'')+'</div>'});document.getElementById('dList').innerHTML=h2};
window.openSh=function(id){if(lock)return;document.getElementById(id).classList.add('on')};
window.closeSh=function(id){document.getElementById(id).classList.remove('on')};
window.pickC=function(i){cSel=i;document.getElementById('cVal').textContent=Cs[i];render();closeSh('cOv');saveDraft()};
window.pickD=function(i){dSel=i;document.getElementById('dVal').textContent=verifyText(Ds[i]);document.getElementById('dVal').style.color='#1c1c22';render();closeSh('dOv');saveDraft()};
var imageReads={fImg:0,bImg:0};
window.prev=function(inp,img){
  if(lock){inp.value='';return}
  if(inp.files&&inp.files[0]){
    var owner=uid,revision=++imageReads[img],r=new FileReader();
    if(img==='fImg')fD='';else bD='';
    r.onload=function(e){
      if(owner!==uid||revision!==imageReads[img]||lock)return;
      document.getElementById(img).src=e.target.result;
      if(img==='fImg')fD=e.target.result;else bD=e.target.result;
      saveDraft();
    };
    r.readAsDataURL(inp.files[0]);
  }
};
function lockUI(v){lock=v;document.getElementById('nm').disabled=v;document.getElementById('idn').disabled=v;document.getElementById('sB').disabled=v;document.getElementById('uF').classList.toggle('dis',v);document.getElementById('uB').classList.toggle('dis',v);document.getElementById('rC').style.pointerEvents=v?'none':'';document.getElementById('rD').style.pointerEvents=v?'none':''}
function saveDraft(){if(subd||!uid)return;try{localStorage.setItem('vd_'+uid,JSON.stringify({rejectedRequest:rejectedRequest,country:Cs[cSel],name:document.getElementById('nm').value,docType:dSel>=0?Ds[dSel]:'',idNumber:document.getElementById('idn').value,fD:fD,bD:bD}))}catch(e){}}
function loadDraft(){if(!uid)return;try{var s=localStorage.getItem('vd_'+uid);if(s){var d=JSON.parse(s);if((d.rejectedRequest==null?null:d.rejectedRequest)!==rejectedRequest)return false;fillData(d);if(d.fD){fD=d.fD;document.getElementById('fImg').src=d.fD}if(d.bD){bD=d.bD;document.getElementById('bImg').src=d.bD}return true}}catch(e){}return false}
function fillData(d){if(d.name!=null)document.getElementById('nm').value=d.name||'';if(d.idNumber!=null)document.getElementById('idn').value=d.idNumber||'';if(d.country){var i=Cs.indexOf(d.country);if(i>=0){cSel=i;document.getElementById('cVal').textContent=d.country}}if(d.docType){var j=Ds.indexOf(d.docType);if(j>=0){dSel=j;document.getElementById('dVal').textContent=verifyText(d.docType);document.getElementById('dVal').style.color='#1c1c22'}}if(d.frontBase64||d.frontUrl)document.getElementById('fImg').src=d.frontBase64||d.frontUrl;if(d.backBase64||d.backUrl)document.getElementById('bImg').src=d.backBase64||d.backUrl}
document.addEventListener('input',function(e){if(e.target.id=='nm'||e.target.id=='idn')saveDraft()});
var unsubscribe=null, watchId=0, attempt=null, lastState=null, rejectedRequest=null;
var pendingText='جاري التحقق من بياناتك', approvedText='تم تحقق من بياناتك بنجاح امضي قدما';
var frontDefault=document.getElementById('fImg').getAttribute('src');
var backDefault=document.getElementById('bImg').getAttribute('src');
function clearDraft(){try{localStorage.removeItem('vd_'+uid)}catch(e){}}
function resetForm(){
  cSel=Cs.indexOf('United States');dSel=-1;fD='';bD='';
  imageReads.fImg++;imageReads.bImg++;
  document.getElementById('nm').value='';
  document.getElementById('idn').value='';
  document.getElementById('cVal').textContent=Cs[cSel];
  document.getElementById('dVal').textContent=verifyText('يرجى اختيار نوع الوثيقة');
  document.getElementById('dVal').style.color='';
  document.getElementById('cSr').value='';
  document.getElementById('fImg').src=frontDefault;
  document.getElementById('bImg').src=backDefault;
  vo.querySelector('#uF input').value='';
  vo.querySelector('#uB input').value='';
  closeSh('cOv');closeSh('dOv');render();
}
function showStoredState(state,requestId){
  var previous=lastState, previousRejection=rejectedRequest;
  lastState=state;
  rejectedRequest=state==='rejected'?String(requestId==null?'legacy':requestId):null;
  if(state==='pending'||state==='approved'){
    subd=true;lockUI(true);closeSh('cOv');closeSh('dOv');
    showVerifyView(vo,state,state==='pending'?pendingText:approvedText);
    return;
  }
  if(state==='rejected'&&(previous!=='rejected'||previousRejection!==rejectedRequest)){
    resetForm();if(!loadDraft())clearDraft();
  }else if(state==='empty'&&previous!==state){
    resetForm();loadDraft();
  }
  subd=false;lockUI(false);showVerifyView(vo,'form');
}
// ضغط الصور لتناسب حد Firestore (حجم المستند الأقصى 1MiB) ثم حفظها كـ Data URL داخل Firestore
async function prepareImageForFirestore(dataUrl){
  var img=new Image();
  await new Promise(function(resolve,reject){img.onload=resolve;img.onerror=function(){reject(new Error('تعذّر قراءة إحدى الصور'))};img.src=dataUrl});
  var canvas=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  var ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
  var quality=.72,result=canvas.toDataURL('image/jpeg',quality);
  while(result.length>420000&&quality>.4){quality-=.08;result=canvas.toDataURL('image/jpeg',quality)}
  while(result.length>420000&&(canvas.width>500||canvas.height>500)){
    canvas.width=Math.max(1,Math.round(canvas.width*.8));canvas.height=Math.max(1,Math.round(canvas.height*.8));
    ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);result=canvas.toDataURL('image/jpeg',quality);
  }
  if(result.length>480000)throw new Error('حجم الصورة كبير؛ يرجى اختيار صورة أصغر');
  return result;
}
window.sub=async function(){
  if(lock||!uid||vo.getAttribute('data-verify-view')!=='form')return;
  var n=document.getElementById('nm').value.trim(),d=document.getElementById('idn').value.trim();
  if(!n)return alert(verifyText('يرجى إدخال الاسم'));if(dSel<0)return alert(verifyText('يرجى اختيار نوع الوثيقة'));if(!d)return alert(verifyText('يرجى إدخال رقم بطاقة الهوية'));if(!fD)return alert(verifyText('يرجى رفع صورة الوجه الأمامي'));if(!bD)return alert(verifyText('يرجى رفع صورة الوجه الخلفي'));
  var request={uid:uid,createdAt:Date.now()};
  var country=Cs[cSel],docType=Ds[dSel],front=fD,back=bD;
  attempt=request;subd=true;lockUI(true);showVerifyView(vo,'loading');
  try{
    var frontBase64=await prepareImageForFirestore(front);
    if(attempt!==request||uid!==request.uid)return;
    var backBase64=await prepareImageForFirestore(back);
    if(attempt!==request||uid!==request.uid)return;
    await setDoc(doc(db,'verifications',request.uid),{uid:request.uid,country:country,name:n,docType:docType,idNumber:d,frontBase64:frontBase64,backBase64:backBase64,imageFormat:'image/jpeg',status:'pending',createdAt:request.createdAt});
    if(attempt===request&&uid===request.uid){attempt=null;clearDraft();refreshVerify()}
  }catch(e){
    if(attempt!==request||uid!==request.uid)return;
    attempt=null;subd=false;lockUI(false);showVerifyView(vo,'form');
    alert(verifyText('خطأ:')+' '+e.message);
  }
};
var isLogin=true;
window.tog=function(){isLogin=!isLogin;document.getElementById('aT').textContent=verifyText(isLogin?'تسجيل الدخول':'إنشاء حساب');document.getElementById('aB').textContent=verifyText(isLogin?'دخول':'إنشاء');document.getElementById('aS').textContent=verifyText(isLogin?'ليس لديك حساب؟ إنشاء حساب':'لديك حساب؟ تسجيل الدخول');document.getElementById('aE').textContent=''};
window.doAuth=async function(){var e=document.getElementById('aEm').value.trim(),p=document.getElementById('aPw').value;document.getElementById('aE').textContent='';if(!e||!p){document.getElementById('aE').textContent=verifyText('الرجاء إدخال البريد وكلمة السر');return}try{if(isLogin)await signInWithEmailAndPassword(auth,e,p);else await createUserWithEmailAndPassword(auth,e,p)}catch(er){document.getElementById('aE').textContent=er.message}};
function stopVerifyWatch(){
  watchId++;
  if(unsubscribe){unsubscribe();unsubscribe=null}
}
var authReady=false;
refreshVerify=function(){
  stopVerifyWatch();
  if(!authReady){showVerifyView(vo,'loading');return}
  if(!uid){showVerifyView(vo,'auth');return}
  var owner=uid,token=watchId;
  showVerifyView(vo,'loading');
  unsubscribe=onSnapshot(doc(db,'verifications',owner),{includeMetadataChanges:true},function(snapshot){
    if(token!==watchId||owner!==uid||snapshot.metadata.fromCache||snapshot.metadata.hasPendingWrites)return;
    var data=snapshot.exists()?snapshot.data():null;
    if(attempt&&(!data||data.createdAt!==attempt.createdAt))return;
    if(attempt){attempt=null;clearDraft()}
    if(!data){showStoredState('empty');return}
    var status=typeof data.status==='string'?data.status.trim().toLowerCase():'';
    if(status==='pending')showStoredState('pending');
    else if(status==='verified'||status==='approved')showStoredState('approved');
    else if(status==='rejected')showStoredState('rejected',data.createdAt);
    else{lockUI(true);showVerifyView(vo,'error','تعذّر تحديد حالة بياناتك')}
  },function(){
    if(token!==watchId||owner!==uid)return;
    lockUI(true);showVerifyView(vo,'error','تعذّر الاتصال للتحقق من حالة بياناتك');
  });
};
render();
onAuthStateChanged(auth,function(u){
  authReady=true;
  var nextUid=u&&u.email&&!u.isAnonymous?u.uid:null;
  if(nextUid!==uid){
    uid=nextUid;attempt=null;lastState=null;rejectedRequest=null;subd=false;resetForm();lockUI(false);
  }
  refreshVerify();
});
}

// Identity verification: حقن قسم التوثيق عند أول ضغطة (نفس نظام الحقن الأصلي)
var acVerifyScriptLoaded=false;
document.getElementById('acVerify').addEventListener('click',function(){
  var vo=document.getElementById('verifyOverlay');
  if(vo){if(refreshVerify)refreshVerify();vo.style.display='block';return;}
  if(acVerifyScriptLoaded){return;}
  acVerifyScriptLoaded=true;
  injectVerifyOverlay();
});

// Settings click
document.getElementById('acSettings').addEventListener('click',function(){
  this.style.transform='scale(.9)';setTimeout(function(){document.getElementById('acSettings').style.transform='';},150);
});

// ============================================================
// صفحة القسيمة (couponOverlay): حقن ديناميكي بنفس نظام التوثيق
// نسخة حرفية من الصورة المرجعية — اتجاه LTR أجنبي بالكامل
// شاشة تحميل مطابقة لقسم التوثيق ونفس المدة (500ms)
// زر الرجوع فعّال: يقفل صفحة القسيمة ويرجع المستخدم خطوة للوراء (صفحة الحساب)
// ============================================================

// زرار الرجوع في صفحة القسيمة: يقفل الـ Overlay ويرجع للبروفايل
window.closeCoupon=function(){var co=document.getElementById('couponOverlay');if(co)co.style.display='none';};

var couponHtml=`
<div class="cp-lg" id="cpLg"><img src="https://gulfxdl.com/assets/loading-D0BtznxM.gif"></div>
<div class="cp-hd"><span class="cp-bk" onclick="closeCoupon()"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg></span><div class="cp-t">قسيمة</div></div>
<div class="cp-tabs">
  <div class="cp-tab on">قسيمة خصم متابعة الصفقات</div>
  <div class="cp-tab">قسيمة خصم الاستثمار التلقائي</div>
  <div class="cp-tab">رصيد السحب</div>
</div>
<div class="cp-body">
  <img class="cp-empty" src="https://gulfxdl.com/assets/empty-light-B1A8k_0V.png" alt="لا يوجد محتوى">
  <div class="cp-empty-tx">لا يوجد محتوى</div>
</div>
`;

// شاشة التحميل: تظهر عند كل فتح للصفحة وتختفي بعد 500ms (نفس مدة قسم التوثيق)
function showCouponLoading(){
  var lg=document.getElementById('cpLg');
  if(!lg)return;
  lg.style.display='flex';
  setTimeout(function(){lg.style.display='none';},500);
}

function injectCouponOverlay(){
  var co=document.createElement('div');
  co.id='couponOverlay';
  co.innerHTML=couponHtml;
  document.body.appendChild(co);if(window.fxLanguage)fxLanguage.track(co);
  // تبديل التبويبات: تفعيل التبويب المضغوط مع تمريره للمنتصف
  document.querySelectorAll('#couponOverlay .cp-tab').forEach(function(t){
    t.addEventListener('click',function(){
      document.querySelectorAll('#couponOverlay .cp-tab').forEach(function(x){x.classList.remove('on');});
      t.classList.add('on');
      if(t.scrollIntoView){t.scrollIntoView({inline:'center',block:'nearest'});}
    });
  });
}

// قسيمة: حقن الصفحة عند أول ضغطة، وأي ضغطة بعدها تعرضها فقط مع شاشة التحميل
var acCouponScriptLoaded=false;
document.getElementById('acCoupon').addEventListener('click',function(){
  if(document.getElementById('couponOverlay')){document.getElementById('couponOverlay').style.display='flex';showCouponLoading();return;}
  if(acCouponScriptLoaded){return;}
  acCouponScriptLoaded=true;
  injectCouponOverlay();
  showCouponLoading();
});

// ============================================================
// صفحة مستواي (levelOverlay): نفس تصميم ملف mstea.html حرفيًا
// حقن ديناميكي بنفس نظام التوثيق والقسيمة
// شاشة تحميل مطابقة ونفس المدة (500ms)
// زر الرجوع فعّال: يقفل الصفحة ويرجع المستخدم للبروفايل
// ============================================================

// زرار الرجوع في صفحة مستواي: يقفل الـ Overlay ويرجع للبروفايل
window.closeLevel=function(){var lo=document.getElementById('levelOverlay');if(lo)lo.style.display='none';};

var levelHtml=`
<div class="lv-lg" id="lvLg"><img src="https://gulfxdl.com/assets/loading-D0BtznxM.gif"></div>
<div class="hdr"><span class="bk" onclick="closeLevel()">&#10094;</span><h1>My Level</h1></div>
<div class="wrap"><div class="card"><div class="badge">Current Level</div><div class="vip">VIP 0</div><div class="stars"><svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7-6.3-3.7L5.7 21l1.5-7L2 9.3l7-.8z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7-6.3-3.7L5.7 21l1.5-7L2 9.3l7-.8z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7-6.3-3.7L5.7 21l1.5-7L2 9.3l7-.8z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7-6.3-3.7L5.7 21l1.5-7L2 9.3l7-.8z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7-6.3-3.7L5.7 21l1.5-7L2 9.3l7-.8z"/></svg></div><div class="clevel"><i></i>Copy Level</div></div><div class="panel"><div class="phead"><b>Team Statistics</b><span class="ref"><svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 11-2.6-6.4M21 3v6h-6"/></svg>Refresh</span></div><div class="rows"><div class="item"><div class="ic"><svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.5"/><path d="M4 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 8h4M19 6v4"/></svg></div><span>Active Team Members <em>&#8594;</em></span></div><div class="item"><div class="ic"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 6.5l1.2 1.2 2.3-2.4" stroke-width="2"/></svg></div><span>Active Direct Members <em>&#8594;</em></span></div></div><div class="note"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/></svg><span>This statistic shows your team members who meet the automatic upgrade requirements for your current Copy Level.</span></div></div></div>
`;

// شاشة التحميل: تظهر عند كل فتح للصفحة وتختفي بعد 500ms (نفس مدة قسم التوثيق)
function showLevelLoading(){
  var lg=document.getElementById('lvLg');
  if(!lg)return;
  lg.style.display='flex';
  setTimeout(function(){lg.style.display='none';},500);
}

function injectLevelOverlay(){
  var lo=document.createElement('div');
  lo.id='levelOverlay';
  lo.innerHTML=levelHtml;
  document.body.appendChild(lo);if(window.fxLanguage)fxLanguage.track(lo);
}

// مستواي: حقن الصفحة عند أول ضغطة، وأي ضغطة بعدها تعرضها فقط مع شاشة التحميل
var acLevelScriptLoaded=false;
document.getElementById('acLevel').addEventListener('click',function(){
  if(document.getElementById('levelOverlay')){document.getElementById('levelOverlay').style.display='block';showLevelLoading();return;}
  if(acLevelScriptLoaded){return;}
  acLevelScriptLoaded=true;
  injectLevelOverlay();
  showLevelLoading();
});

// ============================================================
// صفحة إحصائيات النشاط (statsOverlay): نفس تصميم ملف ahsahiat.html حرفيًا
// حقن ديناميكي بنفس نظام التوثيق والقسيمة
// شاشة تحميل مطابقة ونفس المدة (500ms)
// زر الرجوع فعّال: يقفل الصفحة ويرجع المستخدم للبروفايل
// ============================================================

// زرار الرجوع في صفحة الإحصائيات: يقفل الـ Overlay ويرجع للبروفايل
window.closeStats=function(){var so=document.getElementById('statsOverlay');if(so)so.style.display='none';};

var statsHtml=`
<div class="st-lg" id="stLg"><img src="https://gulfxdl.com/assets/loading-D0BtznxM.gif"></div>
<div class="hd"><span class="bk" onclick="closeStats()">&#8249;</span><h1>Activity Statistics</h1></div>
<div class="wrap"><p class="tz">Filter by timezone UTC+3</p><div class="note">Eligibility requirement: Total top-up of new direct subordinates within the specified period &le; USD 1000</div><p class="lbl">Custom Range</p><div class="card"><div class="row"><span class="k">Start Time</span><span class="v">2026-05-25 00:00:00 <i class="chv">&#8250;</i></span></div><div class="row"><span class="k">End Time</span><span class="v">2026-06-04 00:00:00 <i class="chv">&#8250;</i></span></div></div><button class="btn">Query</button><div class="card"><p class="lbl" style="padding:18px 18px 0;margin:0">Qualified Direct Subordinates</p><div class="cnt"><b>0</b><span>People</span></div><div class="info" style="border-top:1px solid #f2f2f7"><div class="r"><span class="k">Total Qualified Top-up</span><span class="v">1000 USD</span></div><div class="r"><span class="k">Time Range</span></div><div class="rng">2026-05-25 00:00:00 ~ 2026-06-04 00:00:00</div></div></div></div>
`;

// شاشة التحميل: تظهر عند كل فتح للصفحة وتختفي بعد 500ms (نفس مدة قسم التوثيق)
function showStatsLoading(){
  var lg=document.getElementById('stLg');
  if(!lg)return;
  lg.style.display='flex';
  setTimeout(function(){lg.style.display='none';},500);
}

function injectStatsOverlay(){
  var so=document.createElement('div');
  so.id='statsOverlay';
  so.innerHTML=statsHtml;
  document.body.appendChild(so);if(window.fxLanguage)fxLanguage.track(so);
}

// إحصائيات النشاط: حقن الصفحة عند أول ضغطة، وأي ضغطة بعدها تعرضها فقط مع شاشة التحميل
var acStatsScriptLoaded=false;
document.getElementById('acStats').addEventListener('click',function(){
  if(document.getElementById('statsOverlay')){document.getElementById('statsOverlay').style.display='block';showStatsLoading();return;}
  if(acStatsScriptLoaded){return;}
  acStatsScriptLoaded=true;
  injectStatsOverlay();
  showStatsLoading();
});

// ============================================================
// مركز خدمة العملاء: تحميل ملف support.js بنفس نظام باقي الأقسام
// شاشة تحميل مطابقة ونفس المدة (500ms)
// زر الرجوع الخاص بصفحة الدعم يعمل كما هو بدون أي تعديل على الملف
// ============================================================

// شاشة تحميل الدعم: عنصر مستقل بنفس شكل شاشة تحميل التوثيق والقسيمة
var supLgEl=document.createElement('div');
supLgEl.id='supLg';
supLgEl.innerHTML='<img src="https://gulfxdl.com/assets/loading-D0BtznxM.gif">';
document.body.appendChild(supLgEl);

// شاشة التحميل: تظهر عند كل فتح للصفحة وتختفي بعد 500ms (نفس مدة قسم التوثيق)
function showSupportLoading(){
  var lg=document.getElementById('supLg');
  if(!lg)return;
  lg.style.display='flex';
  setTimeout(function(){lg.style.display='none';},500);
}

// خدمة العملاء: تحميل ملف support.js عند أول ضغطة وبعد كل رجوع (الملف يحذف نفسه عند الرجوع)
document.getElementById('acSupport').addEventListener('click',function(){
  showSupportLoading();
  if(document.getElementById('supPage')){return;}
  // عند إعادة الفتح بعد الرجوع: Firebase متهيأ من قبل، فنستخدم نفس التطبيق الموجود بدون المساس بملف support.js
  if(window.firebase&&window.firebase.apps&&window.firebase.apps.length){
    window.firebase.initializeApp=function(){return window.firebase.app();};
  }
  var s=document.createElement('script');
  s.src='support.js';
  document.body.appendChild(s);
});

})();
