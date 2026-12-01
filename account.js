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
#accountOverlay .ac-lang-panel[hidden],#accountOverlay input[hidden]{display:none}
#accountOverlay .ac-lang-panel{position:absolute;top:42px;left:0;z-index:5;padding:6px;background:#fff;color:#241c3e;border-radius:12px;box-shadow:0 6px 24px #1a103d33;min-width:120px}
#accountOverlay .ac-lang-panel button{display:block;width:100%;padding:8px;border-radius:8px}
#accountOverlay .ac-lang-panel button[aria-pressed=true]{background:#8b7fe834}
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
      <button type="button" id="acLangBtn" class="ac-plain" aria-controls="acLangPanel" aria-expanded="false"><img src="https://gulfxdl.com/assets/language-Bymc3Lbd.png" alt=""></button>
      <div class="ac-lang-panel" id="acLangPanel" hidden><button type="button" class="ac-plain" data-ac-lang="ar" lang="ar">العربية</button><button type="button" class="ac-plain" data-ac-lang="en" lang="en">English</button></div>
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
  <div class="ac-action">
    <div class="ac-action-ic"><img src="`+GH+`Shajjs.png" alt="سجل تغييرات الحساب"></div>
    <div class="ac-action-tx">سجل تغييرات الحساب</div>
  </div>
  <div class="ac-action">
    <div class="ac-action-ic"><img src="`+GH+`Ozbsjjz.png" alt="اتفاقية الاستثمار التلقائي"></div>
    <div class="ac-action-tx">اتفاقية الاستثمار التلقائي</div>
  </div>
  <button type="button" class="ac-action" id="acWheel">
    <span class="ac-action-ic"><img src="https://gulfxdl.com/assets/draw-light-Ddf7eLEI.png" alt=""></span>
    <span class="ac-action-tx">عجلة الحظ</span>
  </button>
  <div class="ac-action">
    <div class="ac-action-ic"><img src="`+GH+`Isbshsh.png" alt="دعوة الأصدقاء"></div>
    <div class="ac-action-tx">دعوة الأصدقاء</div>
  </div>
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
  <div class="ac-item">
    <div class="ac-item-ic"><img src="`+GH+`Jzjzjfhhh.png" alt="تحميل التطبيق"></div>
    <div class="ac-item-tx">تحميل التطبيق</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
  <div class="ac-item">
    <div class="ac-item-ic"><img src="`+GH+`Jzjsijs.png" alt="حول"></div>
    <div class="ac-item-tx">حول</div>
    <svg class="ac-item-arr" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#C4C8D1" fill="none" stroke-width="2" stroke-linecap="round"/></svg>
  </div>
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
var acLang=acRead('fx_lang')||'ar';
var acEnglish=['Referral code','Total assets','Asset details','Account change history','Auto-invest agreement','Lucky Wheel','Invite friends','Identity verification','Coupon','My level','Activity statistics','Customer support','Download app','About','Sign out'];
var acLabels=Array.from(overlay.querySelectorAll('.ac-id-group.rtl .ac-row-label,.ac-assets-label span,.ac-assets-info span,.ac-action-tx,.ac-item-tx'));
var acArabic=acLabels.map(function(n){return n.textContent;});
var acById=function(id){return overlay.querySelector('#'+id);};
var acIsAr=function(){return acLang==='ar';};
var acText=function(ar,en){return acIsAr()?ar:en;};
var acLangPanel=acById('acLangPanel'), acThemeBtn=acById('acThemeBtn'), acLangBtn=acById('acLangBtn'), acPhotoBtn=acById('acPhotoBtn');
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
  overlay.lang=acIsAr()?'ar':'en';overlay.dir=acIsAr()?'rtl':'ltr';
  acLabels.forEach(function(n,i){n.textContent=(acIsAr()?acArabic:acEnglish)[i];});
  labelControl(acThemeBtn,'الوضع الداكن','Dark mode');labelControl(acLangBtn,'اللغة','Language');
  labelControl(acPhotoBtn,'تغيير الصورة الشخصية','Change profile photo');
  labelControl(acById('acCopyUid'),'نسخ معرّف الحساب','Copy account UID');
  labelControl(acById('acCopyCode'),'نسخ رمز الدعوة','Copy referral code');
  labelControl(acById('acSettings'),'الإعدادات','Settings');
  acLangPanel.querySelectorAll('button').forEach(function(n){n.setAttribute('aria-pressed',String(n.dataset.acLang===(acIsAr()?'ar':'en')));});
  if(profile)acEmail.textContent=profile.user.email||acText('لا يوجد بريد إلكتروني','No email address');
  overlay.dispatchEvent(new CustomEvent('fx:account-language',{detail:overlay.lang}));
}
function applyAccountTheme(dark){
  document.documentElement.classList.toggle('fx-dark',dark);acThemeBtn.setAttribute('aria-pressed',String(dark));
}
applyAccountTheme(acRead('fx_theme')==='dark');
applyAccountLanguage();
acThemeBtn.addEventListener('click',function(){var dark=!document.documentElement.classList.contains('fx-dark');acStore('fx_theme',dark?'dark':'light');applyAccountTheme(dark);});
function setLangOpen(open){acLangPanel.hidden=!open;acLangBtn.setAttribute('aria-expanded',String(open));}
acLangBtn.addEventListener('click',function(){setLangOpen(acLangPanel.hidden);if(!acLangPanel.hidden)acLangPanel.querySelector('[aria-pressed=true]').focus();});
overlay.addEventListener('keydown',function(e){if(e.key==='Escape'&&!acLangPanel.hidden){setLangOpen(false);acLangBtn.focus();}});
overlay.addEventListener('click',function(e){if(!e.target.closest('#acLangPanel,#acLangBtn'))setLangOpen(false);});
acLangPanel.addEventListener('click',async function(e){
  var btn=e.target.closest('[data-ac-lang]');if(!btn)return;
  var chosen=btn.dataset.acLang;acLang=chosen;acStore('fx_lang',chosen);
  if(typeof curLang!=='undefined'&&typeof window.__applyLang==='function'){
    curLang=chosen;window.__applyLang();
    document.querySelectorAll('#lsL [data-c]').forEach(function(n){n.classList.toggle('on',n.dataset.c===chosen);});
  }
  applyAccountLanguage();setLangOpen(false);acLangBtn.focus();
  var p=profile;if(!p){acStore('fx_lang_lock','1');return;}
  try{await p.fs.setDoc(p.ref,{lang:chosen},{merge:true});try{localStorage.removeItem('fx_lang_lock');}catch(e){}}
  catch(e){acStore('fx_lang_lock','1');if(accountActive)showAccountStatus('تغيّرت اللغة هنا، لكن لم تُحفظ على الحساب.','Language changed here but was not saved to the account.');}
});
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
function updateProfileAvatar(src){acAvatar.src=src||acDefaultAvatar;if(homeAvatar&&homeAvatarDefault)homeAvatar.src=src||homeAvatarDefault;}
function safeAvatar(src){return typeof src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(src)&&src.length<=90000?src:'';}
function authPhoto(user){try{var u=new URL(user.photoURL);return u.protocol==='https:'?u.href:'';}catch(e){return '';}}
function existingCode(v){var c=[v.referralCode,v.inviteCode,v.invitationCode].find(function(value){return typeof value==='string'&&value.trim();});return c?c.trim():'';}
async function makeCode(uid){
  var bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('FXTEM-referral:v1:'+uid));
  return Array.from(new Uint8Array(bytes).slice(0,8),function(n){return n.toString(16).padStart(2,'0');}).join('').toUpperCase();
}
function renderProfile(p,data){
  if(profile!==p||!accountActive)return;
  var nid=data.numberId==null?'':String(data.numberId), code=existingCode(data);
  setValue(acUid,acById('acCopyUid'),nid);setValue(acCode,acById('acCopyCode'),code);
  var b=Number(data.balance||0);acReal=Number.isFinite(b)?'$'+b.toFixed(2):'—';acBal.textContent=acHid?'***':acReal;
  updateProfileAvatar(safeAvatar(data.acProfilePhoto)||authPhoto(p.user));
  if(!code&&attemptedCode!==p.user.uid){
    attemptedCode=p.user.uid;
    (async function(){
      try{
        var generated=await makeCode(p.user.uid);
        if(profile!==p||!accountActive)return;
        await p.fs.runTransaction(p.db,async function(tx){
          var s=await tx.get(p.ref);if(!existingCode(s.data()||{}))tx.set(p.ref,{referralCode:generated},{merge:true});
        });
      }catch(e){if(profile===p&&accountActive)showAccountStatus('تعذّر حفظ رمز الدعوة.','Could not save the referral code.');}
    })();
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
      if(!user||!accountActive)return;
      var p={app:app,user:user,fs:fs,db:db,ref:fs.doc(db,'users',user.uid)};profile=p;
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
  accountActive=false;wheelController.abort();clearTimeout(statusTimer);if(stopAuth)stopAuth();if(stopUser)stopUser();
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
function showVerifyView(vo,view,message){
  vo.querySelector('.vf-message').textContent=message||'';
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
  document.body.appendChild(vo);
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
window.pickD=function(i){dSel=i;document.getElementById('dVal').textContent=Ds[i];document.getElementById('dVal').style.color='#1c1c22';render();closeSh('dOv');saveDraft()};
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
function fillData(d){if(d.name!=null)document.getElementById('nm').value=d.name||'';if(d.idNumber!=null)document.getElementById('idn').value=d.idNumber||'';if(d.country){var i=Cs.indexOf(d.country);if(i>=0){cSel=i;document.getElementById('cVal').textContent=d.country}}if(d.docType){var j=Ds.indexOf(d.docType);if(j>=0){dSel=j;document.getElementById('dVal').textContent=d.docType;document.getElementById('dVal').style.color='#1c1c22'}}if(d.frontBase64||d.frontUrl)document.getElementById('fImg').src=d.frontBase64||d.frontUrl;if(d.backBase64||d.backUrl)document.getElementById('bImg').src=d.backBase64||d.backUrl}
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
  document.getElementById('dVal').textContent='يرجى اختيار نوع الوثيقة';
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
  if(!n)return alert('يرجى إدخال الاسم');if(dSel<0)return alert('يرجى اختيار نوع الوثيقة');if(!d)return alert('يرجى إدخال رقم بطاقة الهوية');if(!fD)return alert('يرجى رفع صورة الوجه الأمامي');if(!bD)return alert('يرجى رفع صورة الوجه الخلفي');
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
    alert('خطأ: '+e.message);
  }
};
var isLogin=true;
window.tog=function(){isLogin=!isLogin;document.getElementById('aT').textContent=isLogin?'تسجيل الدخول':'إنشاء حساب';document.getElementById('aB').textContent=isLogin?'دخول':'إنشاء';document.getElementById('aS').textContent=isLogin?'ليس لديك حساب؟ إنشاء حساب':'لديك حساب؟ تسجيل الدخول';document.getElementById('aE').textContent=''};
window.doAuth=async function(){var e=document.getElementById('aEm').value.trim(),p=document.getElementById('aPw').value;document.getElementById('aE').textContent='';if(!e||!p){document.getElementById('aE').textContent='الرجاء إدخال البريد وكلمة السر';return}try{if(isLogin)await signInWithEmailAndPassword(auth,e,p);else await createUserWithEmailAndPassword(auth,e,p)}catch(er){document.getElementById('aE').textContent=er.message}};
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
  document.body.appendChild(co);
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
  document.body.appendChild(lo);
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
  document.body.appendChild(so);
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
  s.src=GH+'support.js';
  document.body.appendChild(s);
});

})();
