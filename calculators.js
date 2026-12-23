// Pure calculation functions, shared by UI and tests.
const finite=(...n)=>{if(n.some(x=>!Number.isFinite(x)))throw Error('أدخل أرقامًا صحيحة.');};
const positive=(...n)=>{finite(...n);if(n.some(x=>x<=0))throw Error('يجب أن تكون القيمة أكبر من صفر.');};
const nonnegative=(...n)=>{finite(...n);if(n.some(x=>x<0))throw Error('لا يمكن أن تكون القيمة سالبة.');};
export const calculators=[
{id:'frequency',title:'Frequency',ar:'التردد من الزمن الدوري',formula:'f = 1 / T',source:'Principles 3',fields:[['T (µs)',1]],unit:'Hz',compute:([t])=>{positive(t);return 1/(t*1e-6)}},
{id:'period',title:'Period',ar:'الزمن الدوري',formula:'T = 1 / f',source:'Principles 3',fields:[['f (Hz)',500]],unit:'ms',compute:([f])=>{positive(f);return 1000/f}},
{id:'wavelength',title:'Wavelength',ar:'الطول الموجي',formula:'λ = v / f',source:'Principles 7',fields:[['f (GHz)',2.4],['v (m/s)',300000000]],unit:'m',compute:([f,v])=>{positive(f,v);return v/(f*1e9)}},
{id:'db',title:'Decibel',ar:'نسبة تغير القدرة',formula:'10 log₁₀(P₂/P₁)',source:'Principles 9–10',fields:[['P₁ (mW)',4],['P₂ (mW)',8]],unit:'dB',compute:([a,b])=>{positive(a,b);return 10*Math.log10(b/a)}},
{id:'dbm',title:'mW → dBm',ar:'قدرة مرجعية',formula:'10 log₁₀(P/1 mW)',source:'Principles 9',fields:[['P (mW)',100]],unit:'dBm',compute:([p])=>{positive(p);return 10*Math.log10(p)}},
{id:'mw',title:'dBm → mW',ar:'عكس التحويل (مشتق)',formula:'P = 10^(dBm/10)',source:'Principles 9 (derived)',fields:[['P (dBm)',20]],unit:'mW',compute:([p])=>{finite(p);return 10**(p/10)}},
{id:'dbw',title:'W → dBW',ar:'تحويل الواط',formula:'10 log₁₀(P/1 W)',source:'Principles 9',fields:[['P (W)',1]],unit:'dBW',compute:([p])=>{positive(p);return 10*Math.log10(p)}},
{id:'watts',title:'dBW → W',ar:'عكس التحويل (مشتق)',formula:'P = 10^(dBW/10)',source:'Principles 9 (derived)',fields:[['P (dBW)',0]],unit:'W',compute:([p])=>{finite(p);return 10**(p/10)}},
{id:'dbwdbm',title:'dBW → dBm',ar:'تحويل المرجع (مشتق)',formula:'dBm = dBW + 30',source:'Principles 9 (derived)',fields:[['P (dBW)',0]],unit:'dBm',compute:([p])=>{finite(p);return p+30}},
{id:'snr',title:'SNR',ar:'نسبة الإشارة إلى الضوضاء',formula:'SNR = RSSI − Noise',source:'Principles 13, 18',fields:[['RSSI (dBm)',-54],['Noise (dBm)',-90]],unit:'dB',compute:([r,n])=>{finite(r,n);return r-n}},
{id:'sensitivity',title:'Receiver margin',ar:'هامش الحساسية',formula:'Margin = RSSI − Sensitivity',source:'Principles 12 (derived)',fields:[['RSSI (dBm)',-70],['Sensitivity (dBm)',-82]],unit:'dB',compute:([r,s])=>{finite(r,s);return r-s}},
{id:'link',title:'Link Budget',ar:'ميزانية الوصلة',formula:'Rx = Tx + Gtx + Grx − Lc − Lpath − Lother',source:'Principles 15',fields:[['Tx (dBm)',20],['Gtx (dBi)',4],['Grx (dBi)',4],['Cable loss (dB)',4],['Path loss (dB)',69],['Other loss (dB)',0]],unit:'dBm',compute:([t,a,b,c,p,l])=>{finite(t,a,b,c,p,l);nonnegative(c,p,l);return t+a+b-c-p-l}},
{id:'airtime',title:'Payload Airtime',ar:'زمن الحمولة النظري فقط',formula:'t = size × 8 / rate',source:'Concepts 37 (idealized)',fields:[['Size (bytes)',1500],['Rate (Mbps)',6]],unit:'ms',compute:([s,r])=>{nonnegative(s);positive(r);return s*8/(r*1000)}},
{id:'beacon',title:'Beacon Interval',ar:'الفاصل الزمني',formula:'ms = TU × 1.024',source:'Frames 14',fields:[['TU',100]],unit:'ms',compute:([t])=>{nonnegative(t);return t*1.024}},
{id:'rts',title:'RTS Duration',ar:'مدة الحجز',formula:'CTS + 3×SIFS + Data + ACK',source:'Frames 21',fields:[['CTS (µs)',44],['SIFS (µs)',16],['Data (µs)',300],['ACK (µs)',44]],unit:'µs',compute:([c,s,d,a])=>{nonnegative(c,s,d,a);return c+3*s+d+a}},
{id:'cts',title:'CTS Duration',ar:'المدة المتبقية',formula:'RTS duration − CTS time − SIFS',source:'Frames 21',fields:[['RTS duration (µs)',436],['CTS (µs)',44],['SIFS (µs)',16]],unit:'µs',compute:([r,c,s])=>{nonnegative(r,c,s);if(r<c+s)throw Error('المدة المتبقية لا يمكن أن تكون سالبة.');return r-c-s}}
];
export function calculate(id,values){const c=calculators.find(x=>x.id===id);if(!c)throw Error('حاسبة غير معروفة');if(values.some(v=>v===''||v===null||v===undefined))throw Error('أكمل الحقول');const result=c.compute(values.map(Number));if(!Number.isFinite(result))throw Error('النتيجة خارج النطاق العددي');return result}
export const format=n=>Number(n.toPrecision(9)).toString();
