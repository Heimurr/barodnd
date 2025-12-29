import React, { useState, useEffect } from 'react';
import { Heart, Shield, Zap, Star, Sparkles, Swords, Wind, Eye, Moon, ShieldOff, Target, RefreshCw, Plus, Minus, Edit3, Save, ChevronDown, ChevronUp, Settings, Feather, User, Map, Award, Scroll, X, Clover, Anchor, Package, BookOpen, Users, Skull, Crown, Flame, Gem, KeyRound, CircleDot, Trash2, Check, AlertTriangle, Search, Tag, Calendar, MapPin, Heart as HeartIcon, Meh, HelpCircle, Coins, Weight } from 'lucide-react';

// Save/Load helpers
const load = (k, d) => { try { const s = localStorage.getItem('baro_' + k); return s ? JSON.parse(s) : d; } catch { return d; } };

export default function App() {
  const [tab, setTab] = useState('profile');
  
  // State
  const [char, setChar] = useState(() => load('char', { name: 'Baro', title: 'The Pirate', subtitle: 'Keeper of Fate • Last of the Monks of Destiny', race: 'Human', class: 'Monk', subclass: 'Warrior of Shadow', level: 6, background: 'Sailor', alignment: 'Chaotic Neutral', quote: '"The cards never lie... but they love to deceive."' }));
  const [stats, setStats] = useState(() => load('stats', { str: { b: 13, i: 0, n: '' }, dex: { b: 14, i: 0, n: '' }, con: { b: 14, i: 0, n: '' }, int: { b: 8, i: 0, n: '' }, wis: { b: 15, i: 3, n: 'Amulet' }, cha: { b: 12, i: 0, n: '' } }));
  const [combat, setCombat] = useState(() => load('combat', { hp: 52, maxHp: 52, temp: 0, focus: 6, maxFocus: 6, lucky: 3, heroic: 2, reaction: false, uncanny: false, prof: 3, level: 6, conditions: [], deathSaves: { s: 0, f: 0 } }));
  const [weapons, setWeapons] = useState(() => load('weapons', { unarmed: { name: 'Unarmed Strike', dice: '1d8', type: 'Bludgeoning/Force' }, weapon: { name: '', dice: '', type: '' } }));
  const [charImg, setCharImg] = useState(() => load('charImg', null));
  const [mapImg, setMapImg] = useState(() => load('mapImg', null));
  const [inv, setInv] = useState(() => load('inv', { gold: 90, silver: 0, copper: 0, items: [{ id: 1, name: 'Immovable Rod', cat: 'magic', qty: 1, wt: 2, notes: '' }, { id: 2, name: 'Blood Stone', cat: 'quest', qty: 1, wt: 0.5, notes: '' }] }));
  const [journal, setJournal] = useState(() => load('journal', []));
  const [npcs, setNpcs] = useState(() => load('npcs', []));
  const [deck, setDeck] = useState(() => load('deck', { main: [
    { id: 'gem', name: 'Gem', eff: '50 bin gold mücevher', drawn: false, by: '', date: '', notes: '' },
    { id: 'fates', name: 'The Fates', eff: 'Bir olayı olmamış yap', drawn: false, by: '', date: '', notes: '' },
    { id: 'knight', name: 'Knight', eff: 'NPC yardımcı gelir', drawn: false, by: '', date: '', notes: '' },
    { id: 'flames', name: 'Flames', eff: 'Demon düşman, biri ölene kadar', drawn: false, by: '', date: '', notes: '' },
    { id: 'talons', name: 'Talons', eff: 'Magic itemlar yok olur', drawn: false, by: '', date: '', notes: '' },
    { id: 'balance', name: 'Balance', eff: 'Alignment değişir', drawn: false, by: '', date: '', notes: '' },
    { id: 'comet', name: 'Comet', eff: 'Tek zafer = 2-3 level', drawn: false, by: '', date: '', notes: '' },
    { id: 'skull', name: 'Skull', eff: 'Avatar of Death saldırır', drawn: false, by: '', date: '', notes: '' },
    { id: 'ruin', name: 'Ruin', eff: 'Tüm değerli şeyler yok', drawn: false, by: '', date: '', notes: '' },
    { id: 'key', name: 'Key', eff: 'Rare+ silah çek', drawn: false, by: '', date: '', notes: '' },
    { id: 'donjon', name: 'Donjon', eff: 'Başka boyuta hapis', drawn: false, by: '', date: '', notes: '' },
    { id: 'vizier', name: 'Vizier', eff: 'Bir bilgi cevabı', drawn: false, by: '', date: '', notes: '' },
    { id: 'moon', name: 'Moon', eff: '1d3 Wish büyüsü', drawn: false, by: '', date: '', notes: '' },
    { id: 'rogue', name: 'Rogue', eff: 'Gizli NPC düşman', drawn: false, by: '', date: '', notes: '' },
    { id: 'star', name: 'Star', eff: 'Ability +2 (max 24)', drawn: false, by: '', date: '', notes: '' },
    { id: 'throne', name: 'Throne', eff: 'Double Persuasion + Kale', drawn: false, by: '', date: '', notes: '' },
    { id: 'euryale', name: 'Euryale', eff: 'Saves -2 lanet', drawn: false, by: '', date: '', notes: '' },
    { id: 'idiot', name: 'Idiot', eff: 'INT düşer, +1 kart', drawn: false, by: '', date: '', notes: '' },
    { id: 'void', name: 'The Void', eff: 'Ruh hapsedilir', drawn: false, by: '', date: '', notes: '' },
    { id: 'sun', name: 'Sun', eff: '50k XP + Wondrous item', drawn: false, by: '', date: '', notes: '' },
    { id: 'fool', name: 'Fool', eff: '3-4 level kaybet', drawn: false, by: '', date: '', notes: '' },
    { id: 'jester', name: 'Jester', eff: '10k XP veya 2 kart', drawn: false, by: '', date: '', notes: '' },
  ], forbidden: [
    { id: 'baba', name: 'Baba Vanga', eff: 'Birinin ölüm zamanını gör', cost: 'Kendi ölüm zamanını bil', drawn: false, by: '', date: '', notes: '' },
    { id: 'resurrection', name: 'Forced Resurrection', eff: 'True Resurrection zorla', cost: 'Sonuçları olur', drawn: false, by: '', date: '', notes: '' },
    { id: 'lexicon', name: 'Lexicon', eff: 'Tüm dilleri anla', cost: 'Konuşamaz yazamazsın', drawn: false, by: '', date: '', notes: '' },
    { id: 'perfect', name: 'Perfect Roll', eff: '1 gün tüm d20 crit', cost: 'O gün d20 kadar HP kaybet', drawn: false, by: '', date: '', notes: '' },
    { id: 'soul', name: 'Soul Exchange', eff: 'Ruh değişimi', cost: 'Yeni beden hakkında bilgi yok', drawn: false, by: '', date: '', notes: '' },
    { id: 'armageddon', name: 'Armageddon', eff: '7 günde dünya yok', cost: 'Dünya yok olur', drawn: false, by: '', date: '', notes: '' },
    { id: 'renaissance', name: 'Renaissance', eff: 'Yaşam olmayan yerde yaşam', cost: '-', drawn: false, by: '', date: '', notes: '' },
    { id: 'truekill', name: 'True Word Kill', eff: '7 günde öldüremezse ölür', cost: 'Hedef bunu bilir', drawn: false, by: '', date: '', notes: '' },
  ]}));

  // Save
  useEffect(() => {
    localStorage.setItem('baro_char', JSON.stringify(char));
    localStorage.setItem('baro_stats', JSON.stringify(stats));
    localStorage.setItem('baro_combat', JSON.stringify(combat));
    localStorage.setItem('baro_weapons', JSON.stringify(weapons));
    localStorage.setItem('baro_charImg', JSON.stringify(charImg));
    localStorage.setItem('baro_mapImg', JSON.stringify(mapImg));
    localStorage.setItem('baro_inv', JSON.stringify(inv));
    localStorage.setItem('baro_journal', JSON.stringify(journal));
    localStorage.setItem('baro_npcs', JSON.stringify(npcs));
    localStorage.setItem('baro_deck', JSON.stringify(deck));
  }, [char, stats, combat, weapons, charImg, mapImg, inv, journal, npcs, deck]);

  // Calcs
  const mod = (s) => Math.floor(((stats[s].b + stats[s].i) - 10) / 2);
  const modStr = (s) => { const m = mod(s); return m >= 0 ? '+' + m : '' + m; };
  const ac = 10 + mod('dex') + mod('wis');
  const atk = combat.prof + mod('dex');
  const stunDC = 8 + combat.prof + mod('wis');

  const tabs = [
    { id: 'profile', label: 'Profile', Icon: User },
    { id: 'combat', label: 'Combat', Icon: Swords },
    { id: 'inventory', label: 'Inventory', Icon: Package },
    { id: 'journal', label: 'Journal', Icon: BookOpen },
    { id: 'npcs', label: 'NPCs', Icon: Users },
    { id: 'deck', label: 'Deck', Icon: Crown },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 text-slate-100">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl" />
      </div>
      
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏴‍☠️</span>
              <span className="font-bold text-amber-400">{char.name}</span>
            </div>
            <div className="flex gap-1">
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm ${tab === t.id ? 'bg-violet-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}>
                  <t.Icon size={14} /><span className="hidden md:inline">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {tab === 'profile' && <Profile char={char} setChar={setChar} stats={stats} setStats={setStats} charImg={charImg} setCharImg={setCharImg} mapImg={mapImg} setMapImg={setMapImg} modStr={modStr} combat={combat} setCombat={setCombat} />}
        {tab === 'combat' && <Combat combat={combat} setCombat={setCombat} weapons={weapons} setWeapons={setWeapons} stats={stats} setStats={setStats} mod={mod} modStr={modStr} ac={ac} atk={atk} stunDC={stunDC} />}
        {tab === 'inventory' && <Inventory inv={inv} setInv={setInv} stats={stats} />}
        {tab === 'journal' && <Journal journal={journal} setJournal={setJournal} />}
        {tab === 'npcs' && <NPCs npcs={npcs} setNpcs={setNpcs} />}
        {tab === 'deck' && <Deck deck={deck} setDeck={setDeck} />}
      </main>
    </div>
  );
}

// Components
const Card = ({ children, className = '' }) => <div className={`bg-slate-900/50 backdrop-blur border border-slate-800/50 rounded-xl ${className}`}>{children}</div>;
const Input = ({ label, value, onChange, type = 'text', placeholder = '' }) => (
  <div>
    {label && <label className="text-xs text-slate-400 block mb-1">{label}</label>}
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/50" />
  </div>
);
const TextArea = ({ label, value, onChange, rows = 3, placeholder = '' }) => (
  <div>
    {label && <label className="text-xs text-slate-400 block mb-1">{label}</label>}
    <textarea value={value} onChange={onChange} rows={rows} placeholder={placeholder} className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/50" />
  </div>
);
const Badge = ({ children, color = 'slate' }) => {
  const c = { slate: 'bg-slate-800 text-slate-300', violet: 'bg-violet-900/50 text-violet-300', amber: 'bg-amber-900/50 text-amber-300', rose: 'bg-rose-900/50 text-rose-300', emerald: 'bg-emerald-900/50 text-emerald-300', sky: 'bg-sky-900/50 text-sky-300' };
  return <span className={`${c[color]} px-2 py-0.5 rounded-full text-xs`}>{children}</span>;
};
const Dots = ({ cur, max, onChange, color = 'violet' }) => {
  const c = { violet: 'bg-violet-500', amber: 'bg-amber-500', orange: 'bg-orange-500', sky: 'bg-sky-500', emerald: 'bg-emerald-500' };
  return (
    <div className="flex gap-1">
      {[...Array(max)].map((_, i) => (
        <button key={i} onClick={() => onChange(i + 1 === cur ? i : i + 1)} className={`w-5 h-5 rounded-full border-2 ${i < cur ? c[color] + ' border-transparent' : 'bg-slate-800 border-slate-600'}`} />
      ))}
    </div>
  );
};
const ImgUpload = ({ img, setImg, label, aspect = 'aspect-square' }) => {
  const upload = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setImg(r.result); r.readAsDataURL(f); } };
  return (
    <div className={`relative ${aspect} bg-slate-800/30 rounded-xl border-2 border-dashed border-slate-700 overflow-hidden group hover:border-violet-500/50`}>
      {img ? (
        <>
          <img src={img} alt="" className="w-full h-full object-cover" />
          <button onClick={() => setImg(null)} className="absolute top-2 right-2 p-1.5 bg-slate-900/80 rounded-full opacity-0 group-hover:opacity-100 hover:bg-rose-900"><X size={14} /></button>
        </>
      ) : (
        <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer">
          <Plus size={24} className="text-slate-500 mb-2" />
          <span className="text-sm text-slate-400">{label}</span>
          <input type="file" accept="image/*" onChange={upload} className="hidden" />
        </label>
      )}
    </div>
  );
};

// Profile Page
const Profile = ({ char, setChar, stats, setStats, charImg, setCharImg, mapImg, setMapImg, modStr, combat, setCombat }) => {
  const [edit, setEdit] = useState(false);
  const [editStats, setEditStats] = useState(false);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <ImgUpload img={charImg} setImg={setCharImg} label="Karakter Resmi" aspect="aspect-[3/4]" />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <Card className="p-6">
            <div className="flex justify-between mb-4">
              <div>
                {edit ? <Input value={char.name} onChange={e => setChar({...char, name: e.target.value})} /> : <h2 className="text-3xl font-bold text-amber-400">{char.name}</h2>}
                {edit ? <Input value={char.title} onChange={e => setChar({...char, title: e.target.value})} /> : <p className="text-slate-400">"{char.title}"</p>}
              </div>
              <button onClick={() => setEdit(!edit)} className="p-2 hover:bg-slate-800 rounded-lg">{edit ? <Save size={16} /> : <Edit3 size={16} />}</button>
            </div>
            {edit ? (
              <div className="grid grid-cols-2 gap-3">
                <Input label="Subtitle" value={char.subtitle} onChange={e => setChar({...char, subtitle: e.target.value})} />
                <Input label="Quote" value={char.quote} onChange={e => setChar({...char, quote: e.target.value})} />
                <Input label="Irk" value={char.race} onChange={e => setChar({...char, race: e.target.value})} />
                <Input label="Level" type="number" value={char.level} onChange={e => setChar({...char, level: +e.target.value})} />
                <Input label="Sınıf" value={char.class} onChange={e => setChar({...char, class: e.target.value})} />
                <Input label="Alt Sınıf" value={char.subclass} onChange={e => setChar({...char, subclass: e.target.value})} />
                <Input label="Background" value={char.background} onChange={e => setChar({...char, background: e.target.value})} />
                <Input label="Alignment" value={char.alignment} onChange={e => setChar({...char, alignment: e.target.value})} />
              </div>
            ) : (
              <>
                <p className="text-sm text-violet-400 mb-4">{char.quote}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[['Irk', char.race], ['Level', char.level], ['Sınıf', char.class + ' (' + char.subclass + ')'], ['Background', char.background]].map(([l, v]) => (
                    <div key={l} className="bg-slate-800/30 rounded-lg p-3"><span className="text-xs text-slate-500 block">{l}</span><span>{v}</span></div>
                  ))}
                </div>
              </>
            )}
          </Card>
          <Card className="p-6">
            <div className="flex justify-between mb-4">
              <h3 className="text-lg font-semibold text-amber-400">Ability Scores</h3>
              <button onClick={() => setEditStats(!editStats)} className="p-2 hover:bg-slate-800 rounded-lg">{editStats ? <Save size={16} /> : <Edit3 size={16} />}</button>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {Object.entries(stats).map(([k, v]) => (
                <div key={k} className="text-center">
                  <div className="text-xs text-slate-500 uppercase mb-1">{k}</div>
                  {editStats ? (
                    <div className="space-y-1">
                      <input type="number" value={v.b} onChange={e => setStats({...stats, [k]: {...v, b: +e.target.value}})} className="w-full bg-slate-800 rounded px-2 py-1 text-center text-sm" />
                      <input type="number" value={v.i} onChange={e => setStats({...stats, [k]: {...v, i: +e.target.value}})} placeholder="+item" className="w-full bg-slate-800 rounded px-2 py-1 text-center text-xs" />
                      <input value={v.n} onChange={e => setStats({...stats, [k]: {...v, n: e.target.value}})} placeholder="item" className="w-full bg-slate-800 rounded px-1 py-0.5 text-center text-xs" />
                    </div>
                  ) : (
                    <>
                      <div className="text-2xl font-bold text-amber-400">{modStr(k)}</div>
                      <div className="text-xs text-slate-500">{v.b + v.i}</div>
                      {v.i > 0 && <div className="text-xs text-violet-400">+{v.i} {v.n}</div>}
                    </>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold text-orange-400 mb-3 flex items-center gap-2"><User size={16} /> Human</h3>
          {['Resourceful - Heroic Inspiration', 'Skillful - +1 Skill', 'Versatile - +1 Origin Feat'].map(t => <div key={t} className="bg-slate-800/30 rounded-lg p-2 text-sm mb-2">{t}</div>)}
        </Card>
        <Card className="p-4">
          <h3 className="font-semibold text-amber-400 mb-3 flex items-center gap-2"><Award size={16} /> Feats</h3>
          {[['Tavern Brawler', 'Origin', 'Push, Rerolls'], ['Lucky', 'Origin', '3 Luck Points'], ['Observant', 'General', 'Perception Expertise']].map(([n, t, d]) => (
            <div key={n} className="bg-slate-800/30 rounded-lg p-2 mb-2"><div className="flex items-center gap-2"><span className="text-sm font-medium">{n}</span><Badge color="violet">{t}</Badge></div><p className="text-xs text-slate-500">{d}</p></div>
          ))}
        </Card>
        <Card className="p-4">
          <h3 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2"><Shield size={16} /> Proficiencies</h3>
          <div className="space-y-2">
            <div><span className="text-xs text-slate-500">Silahlar</span><div className="flex gap-1 flex-wrap mt-1"><Badge>Simple</Badge><Badge>Martial (Light)</Badge></div></div>
            <div><span className="text-xs text-slate-500">Saves</span><div className="flex gap-1 mt-1"><Badge color="violet">STR</Badge><Badge color="violet">DEX</Badge></div></div>
            <div><span className="text-xs text-slate-500">Skills</span><div className="flex gap-1 flex-wrap mt-1">{['Acrobatics', 'Stealth', 'Insight', 'Perception★', 'Sleight of Hand'].map(s => <Badge key={s} color={s.includes('★') ? 'amber' : 'sky'}>{s}</Badge>)}</div></div>
          </div>
        </Card>
      </div>
      <Card className="p-4">
        <h3 className="font-semibold text-emerald-400 mb-3 flex items-center gap-2"><Map size={16} /> Dünya Haritası</h3>
        <ImgUpload img={mapImg} setImg={setMapImg} label="Dünya Haritası" aspect="aspect-[21/9]" />
      </Card>
    </div>
  );
};

// Combat Page
const Combat = ({ combat, setCombat, weapons, setWeapons, stats, setStats, mod, modStr, ac, atk, stunDC }) => {
  const [dmgIn, setDmgIn] = useState('');
  const [healIn, setHealIn] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [editW, setEditW] = useState(null);
  const [showShadow, setShowShadow] = useState(false);
  const [editStats, setEditStats] = useState(false);
  
  const damage = () => { const d = +dmgIn || 0; if (d > 0) { let t = combat.temp, h = combat.hp; if (t > 0) { const r = Math.max(0, d - t); t = Math.max(0, t - d); h = Math.max(0, h - r); } else { h = Math.max(0, h - d); } setCombat({...combat, hp: h, temp: t}); setDmgIn(''); }};
  const heal = () => { const h = +healIn || 0; if (h > 0) { setCombat({...combat, hp: Math.min(combat.maxHp, combat.hp + h), deathSaves: { s: 0, f: 0 }}); setHealIn(''); }};
  const deflect = '1d10+' + mod('dex') + '+' + combat.level;
  const slowFall = combat.level * 5;
  const conditions = ['Blinded', 'Charmed', 'Frightened', 'Grappled', 'Incapacitated', 'Paralyzed', 'Poisoned', 'Prone', 'Restrained', 'Stunned', 'Unconscious'];
  const toggleCond = c => setCombat({...combat, conditions: combat.conditions.includes(c) ? combat.conditions.filter(x => x !== c) : [...combat.conditions, c]});

  const ActionCard = ({ title, cost, desc, sub, color, Icon, imp }) => (
    <div className={`rounded-xl border-l-4 ${color === 'attack' ? 'border-l-rose-500 bg-rose-950/20' : color === 'bonus' ? 'border-l-violet-500 bg-violet-950/20' : 'border-l-sky-500 bg-sky-950/20'} p-3 mb-2 ${imp ? 'ring-1 ring-amber-500/30' : ''}`}>
      <div className="flex justify-between items-start mb-1">
        <div className="flex items-center gap-2"><Icon size={14} className="text-slate-400" /><span className="font-medium">{title}</span>{imp && <Sparkles size={10} className="text-amber-400" />}</div>
        {cost && <Badge color={cost.includes('Ücretsiz') || cost.includes('Pasif') ? 'emerald' : 'violet'}>{cost}</Badge>}
      </div>
      <p className="text-sm text-slate-400">{desc}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  );

  return (
    <div className="space-y-4 pb-20">
      <div className="flex justify-end"><button onClick={() => setShowSettings(!showSettings)} className="p-2 hover:bg-slate-800 rounded-lg"><Settings size={16} /></button></div>
      {showSettings && (
        <Card className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Input label="Total HP" type="number" value={combat.maxHp} onChange={e => setCombat({...combat, maxHp: +e.target.value})} />
            <Input label="Max Focus" type="number" value={combat.maxFocus} onChange={e => setCombat({...combat, maxFocus: +e.target.value})} />
            <Input label="Level" type="number" value={combat.level} onChange={e => setCombat({...combat, level: +e.target.value})} />
            <Input label="Prof" type="number" value={combat.prof} onChange={e => setCombat({...combat, prof: +e.target.value})} />
          </div>
        </Card>
      )}
      
      <div className="grid grid-cols-12 gap-3">
        <Card className="col-span-12 md:col-span-5 p-4">
          <div className="flex justify-between items-center mb-2">
            <Heart className="text-rose-400" size={20} />
            <div><span className="text-3xl font-bold">{combat.hp}</span><span className="text-slate-500">/{combat.maxHp}</span>{combat.temp > 0 && <Badge color="sky" className="ml-2">+{combat.temp}</Badge>}</div>
          </div>
          <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden mb-3"><div className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full" style={{width: Math.max(0, (combat.hp / combat.maxHp) * 100) + '%'}} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div className="flex gap-1"><Input type="number" value={dmgIn} onChange={e => setDmgIn(e.target.value)} placeholder="Hasar" /><button onClick={damage} className="bg-rose-700 hover:bg-rose-600 px-2 rounded-lg"><Minus size={14} /></button></div>
            <div className="flex gap-1"><Input type="number" value={healIn} onChange={e => setHealIn(e.target.value)} placeholder="Heal" /><button onClick={heal} className="bg-emerald-700 hover:bg-emerald-600 px-2 rounded-lg"><Plus size={14} /></button></div>
          </div>
          <div className="flex items-center gap-2 mt-2"><span className="text-xs text-sky-400">Temp:</span><input type="number" value={combat.temp} onChange={e => setCombat({...combat, temp: Math.max(0, +e.target.value)})} className="w-16 bg-slate-800/50 rounded px-2 py-1 text-center text-sm" /></div>
        </Card>
        <Card className="col-span-4 md:col-span-2 p-4 flex flex-col items-center justify-center">
          <Shield className="text-sky-400" size={28} />
          <span className="text-4xl font-bold">{ac}</span>
          <span className="text-xs text-sky-400">AC</span>
        </Card>
        <Card className="col-span-8 md:col-span-5 p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Zap size={14} className="text-violet-400" /><span className="text-sm">Focus</span></div><Dots cur={combat.focus} max={combat.maxFocus} onChange={v => setCombat({...combat, focus: v})} /></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Star size={14} className="text-amber-400" /><span className="text-sm">Lucky</span></div><Dots cur={combat.lucky} max={3} onChange={v => setCombat({...combat, lucky: v})} color="amber" /></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Sparkles size={14} className="text-orange-400" /><span className="text-sm">Heroic</span></div><Dots cur={combat.heroic} max={2} onChange={v => setCombat({...combat, heroic: v})} color="orange" /></div>
            <div className="flex items-center justify-between"><div className="flex items-center gap-2"><ShieldOff size={14} className="text-sky-400" /><span className="text-sm">Reaction</span></div><button onClick={() => setCombat({...combat, reaction: !combat.reaction})} className={`w-5 h-5 rounded-full border-2 ${!combat.reaction ? 'bg-sky-500 border-transparent' : 'border-slate-600'}`} /></div>
          </div>
        </Card>
      </div>

      {combat.hp === 0 && (
        <Card className="p-4">
          <h3 className="flex items-center gap-2 mb-3 text-rose-400"><Skull size={16} /> Death Saves</h3>
          <div className="flex justify-around">
            <div className="text-center"><span className="text-sm text-emerald-400 block mb-2">Başarı</span><div className="flex gap-2">{[0,1,2].map(i => <button key={i} onClick={() => setCombat({...combat, deathSaves: {...combat.deathSaves, s: i+1 === combat.deathSaves.s ? i : i+1}})} className={`w-6 h-6 rounded-full border-2 ${i < combat.deathSaves.s ? 'bg-emerald-500 border-transparent' : 'border-slate-600'}`} />)}</div></div>
            <div className="text-center"><span className="text-sm text-rose-400 block mb-2">Başarısız</span><div className="flex gap-2">{[0,1,2].map(i => <button key={i} onClick={() => setCombat({...combat, deathSaves: {...combat.deathSaves, f: i+1 === combat.deathSaves.f ? i : i+1}})} className={`w-6 h-6 rounded-full border-2 ${i < combat.deathSaves.f ? 'bg-rose-500 border-transparent' : 'border-slate-600'}`} />)}</div></div>
          </div>
        </Card>
      )}

      <Card className="p-4">
        <h3 className="flex items-center gap-2 mb-2 text-amber-400"><AlertTriangle size={14} /> Conditions</h3>
        <div className="flex flex-wrap gap-1">{conditions.map(c => <button key={c} onClick={() => toggleCond(c)} className={`px-2 py-1 rounded-lg text-xs ${combat.conditions.includes(c) ? 'bg-amber-600 text-white' : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700'}`}>{c}</button>)}</div>
      </Card>

      <div>
        <h2 className="text-sm font-semibold text-rose-400 mb-2 flex items-center gap-2"><Swords size={14} /> Silahlar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {['unarmed', 'weapon'].map(type => {
            const w = weapons[type];
            if (editW === type) return (
              <Card key={type} className="p-3">
                <Input label="İsim" value={w.name} onChange={e => setWeapons({...weapons, [type]: {...w, name: e.target.value}})} />
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Input label="Hasar" value={w.dice} onChange={e => setWeapons({...weapons, [type]: {...w, dice: e.target.value}})} />
                  <Input label="Tip" value={w.type} onChange={e => setWeapons({...weapons, [type]: {...w, type: e.target.value}})} />
                </div>
                <div className="flex justify-end gap-2 mt-3"><button className="px-3 py-1 bg-slate-700 rounded-lg text-sm" onClick={() => setEditW(null)}>İptal</button><button className="px-3 py-1 bg-violet-600 rounded-lg text-sm" onClick={() => setEditW(null)}>Kaydet</button></div>
              </Card>
            );
            if (!w.name && type === 'weapon') return <Card key={type} className="p-4 border-dashed cursor-pointer hover:border-violet-500/50" onClick={() => setEditW(type)}><div className="flex flex-col items-center text-slate-500"><Plus size={24} /><span className="text-sm mt-2">Silah Ekle</span></div></Card>;
            return (
              <Card key={type} className="p-3">
                <div className="flex justify-between mb-2"><span className="font-medium">{w.name}</span><button onClick={() => setEditW(type)} className="p-1 hover:bg-slate-800 rounded"><Edit3 size={12} /></button></div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800/30 rounded-lg p-2 text-center"><span className="text-xs text-slate-500 block">Damage</span><span className="text-lg font-bold text-rose-400">{w.dice}</span></div>
                  <div className="bg-slate-800/30 rounded-lg p-2 text-center"><span className="text-xs text-slate-500 block">DEX</span><span className="text-lg font-bold">+{atk}</span></div>
                </div>
                <div className="text-xs text-slate-500 text-center mt-2">{w.type}</div>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <h2 className="text-sm font-semibold text-rose-400 mb-2"><Target size={14} className="inline mr-1" />Action</h2>
          <ActionCard title="Attack (Extra)" Icon={Swords} color="attack" imp desc="2 kez saldır." />
          <ActionCard title="Stunning Strike" Icon={Zap} color="attack" cost="1 Focus" desc={'CON DC ' + stunDC + '. Fail = Stunned'} />
          <ActionCard title="Empowered" Icon={Sparkles} color="attack" cost="Pasif" desc="Force damage." />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-violet-400 mb-2"><Zap size={14} className="inline mr-1" />Bonus Action</h2>
          <ActionCard title="Flurry of Blows" Icon={Swords} color="bonus" cost="1 Focus" imp desc="2 ekstra strike." />
          <ActionCard title="Martial Arts" Icon={Swords} color="bonus" cost="Ücretsiz" desc="1 strike." />
          <ActionCard title="Shadow Step" Icon={Moon} color="bonus" cost="Ücretsiz" imp desc="60ft teleport + Adv." />
          <ActionCard title="Patient Defense" Icon={Shield} color="bonus" cost="Ücretsiz/1FP" desc="Disengage/+Dodge" />
          <ActionCard title="Step of Wind" Icon={Wind} color="bonus" cost="Ücretsiz/1FP" desc="Dash/+Disengage" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-sky-400 mb-2"><ShieldOff size={14} className="inline mr-1" />Reaction</h2>
          <ActionCard title="Deflect Attacks" Icon={ShieldOff} color="reaction" cost="Ücretsiz/1FP" imp desc={deflect + ' hasar azalt.'} sub="0'a düşerse geri yönlendir" />
          <ActionCard title="Slow Fall" Icon={Feather} color="reaction" cost="Ücretsiz" desc={slowFall + ' düşme hasarı azalt.'} />
          <ActionCard title="Opportunity" Icon={Swords} color="reaction" cost="Ücretsiz" desc="1 melee." />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className={`p-3 ${combat.uncanny ? 'opacity-50' : ''}`}>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2"><RefreshCw size={16} className="text-emerald-400" /><span className="font-medium">Uncanny Metabolism</span></div>
            <button onClick={() => setCombat({...combat, uncanny: !combat.uncanny})} className={`px-3 py-1 rounded-lg text-sm ${combat.uncanny ? 'bg-slate-700' : 'bg-emerald-700'}`}>{combat.uncanny ? 'Kullanıldı' : 'Kullan'}</button>
          </div>
          <p className="text-xs text-slate-400 mt-1">Initiative: Tüm Focus + 1d8+{combat.level} HP</p>
        </Card>
        <Card className="p-3 cursor-pointer" onClick={() => setShowShadow(!showShadow)}>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2"><Eye size={16} className="text-violet-400" /><span className="font-medium">Shadow Arts</span><Badge color="violet">1 FP</Badge></div>
            {showShadow ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </Card>
      </div>
      {showShadow && (
        <div className="grid grid-cols-3 gap-2">
          {[['Darkness', 'Karanlık büyüsü'], ['Darkvision', '60 ft görüş'], ['Shadowy Figments', 'Minor Illusion']].map(([n, d]) => <Card key={n} className="p-3 text-center"><span className="text-violet-300 font-medium">{n}</span><p className="text-xs text-slate-500 mt-1">{d}</p></Card>)}
        </div>
      )}

      <Card className="p-4">
        <div className="flex justify-between items-center mb-3"><span className="text-sm text-slate-400">Stats</span><button onClick={() => setEditStats(!editStats)} className="p-1 hover:bg-slate-800 rounded">{editStats ? <Save size={14} /> : <Edit3 size={14} />}</button></div>
        <div className="flex justify-between items-center">
          <div className="grid grid-cols-6 gap-4 flex-1">
            {Object.entries(stats).map(([k, v]) => (
              <div key={k} className="text-center">
                <div className="text-xs text-slate-500 uppercase">{k}</div>
                {editStats ? <input type="number" value={v.b} onChange={e => setStats({...stats, [k]: {...v, b: +e.target.value}})} className="w-full bg-slate-800 rounded px-1 py-1 text-center text-sm mt-1" /> : <><div className="text-xl font-bold text-amber-400">{modStr(k)}</div><div className="text-xs text-slate-500">{v.b + v.i}</div></>}
              </div>
            ))}
          </div>
          <div className="border-l border-slate-800 pl-4 ml-4 text-center"><div className="text-xs text-slate-500">STUN DC</div><div className="text-xl font-bold text-rose-400">{stunDC}</div></div>
        </div>
      </Card>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur border-t border-slate-800 p-3 z-40">
        <div className="max-w-7xl mx-auto flex justify-center gap-2 flex-wrap">
          <button onClick={() => setCombat({...combat, focus: Math.max(0, combat.focus - 1)})} disabled={combat.focus === 0} className="bg-violet-700/60 disabled:bg-slate-700 disabled:opacity-50 px-3 py-2 rounded-lg text-sm flex items-center gap-1"><Zap size={14} />-1 Focus</button>
          <button onClick={() => setCombat({...combat, lucky: Math.max(0, combat.lucky - 1)})} disabled={combat.lucky === 0} className="bg-amber-700/60 disabled:bg-slate-700 disabled:opacity-50 px-3 py-2 rounded-lg text-sm flex items-center gap-1"><Star size={14} />-1 Lucky</button>
          <button onClick={() => setCombat({...combat, heroic: Math.max(0, combat.heroic - 1)})} disabled={combat.heroic === 0} className="bg-orange-700/60 disabled:bg-slate-700 disabled:opacity-50 px-3 py-2 rounded-lg text-sm flex items-center gap-1"><Sparkles size={14} />-1 Heroic</button>
          <button onClick={() => setCombat({...combat, reaction: false})} className="bg-slate-700 px-3 py-2 rounded-lg text-sm flex items-center gap-1"><RefreshCw size={14} />Yeni Tur</button>
          <button onClick={() => setCombat({...combat, hp: combat.maxHp, temp: 0, focus: combat.maxFocus, lucky: 3, heroic: 2, reaction: false, uncanny: false, conditions: [], deathSaves: {s:0,f:0}})} className="bg-emerald-700 px-3 py-2 rounded-lg text-sm">🌙 Long Rest</button>
        </div>
      </div>
    </div>
  );
};
.id, {notes: e.target.value})} />
                  <div><label className="text-xs text-slate-400 block mb-1">Resim</label><input type="file" accept="image/*" onChange={e => uploadImg(npc.id, e)} className="text-sm" /></div>
                  <div className="flex justify-between"><button className="px-3 py-1 bg-rose-700 rounded-lg text-sm flex items-center gap-1" onClick={() => del(npc.id)}><Trash2 size={12} />Sil</button><button className="px-3 py-1 bg-violet-600 rounded-lg text-sm" onClick={() => setEditNpc(null)}>Tamam</button></div>
                </div>
              ) : (
                <>
                  {npc.img ? <div className="aspect-square overflow-hidden"><img src={npc.img} alt="" className="w-full h-full object-cover" /></div> : <div className="aspect-square bg-slate-800/30 flex items-center justify-center"><User size={48} className="text-slate-600" /></div>}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div><h4 className="font-semibold">{npc.name}</h4>{npc.title && <p className="text-sm text-slate-400">{npc.title}</p>}</div>
                      <Badge color={rel?.color}>{rel?.label}</Badge>
                    </div>
                    {npc.loc && <div className="flex items-center gap-1 text-xs text-slate-500 mb-2"><MapPin size={12} />{npc.loc}</div>}
                    {npc.notes && <p className="text-sm text-slate-300 mb-3">{npc.notes}</p>}
                    <div className="flex justify-between items-center"><span className="text-xs text-slate-500">{npc.met && 'Tanışma: ' + npc.met}</span><button onClick={() => setEditNpc(npc.id)} className="p-1 hover:bg-slate-800 rounded"><Edit3 size={14} /></button></div>
                  </div>
                </>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Deck of Many Things Page
const Deck = ({ deck, setDeck }) => {
  const [sel, setSel] = useState(null);
  const [showForbidden, setShowForbidden] = useState(false);

  const updateMain = (id, u) => setDeck({...deck, main: deck.main.map(c => c.id === id ? {...c, ...u} : c)});
  const updateForbidden = (id, u) => setDeck({...deck, forbidden: deck.forbidden.map(c => c.id === id ? {...c, ...u} : c)});

  const icons = { gem: Gem, fates: Star, knight: Users, flames: Flame, talons: Feather, balance: CircleDot, comet: Sparkles, skull: Skull, ruin: Trash2, key: KeyRound, donjon: Shield, vizier: Eye, moon: Moon, rogue: User, star: Star, throne: Crown, euryale: Eye, idiot: Meh, void: CircleDot, sun: Sparkles, fool: Meh, jester: Sparkles, baba: Eye, resurrection: RefreshCw, lexicon: BookOpen, perfect: Target, soul: Users, armageddon: Flame, renaissance: Sparkles, truekill: Skull };
  
  const getColor = (c, forbidden = false) => {
    if (forbidden) return 'from-rose-950/50 border-rose-800/50';
    if (c.drawn) return 'from-slate-800/50 border-slate-700/50 opacity-50';
    const pos = ['gem', 'fates', 'knight', 'key', 'vizier', 'moon', 'star', 'throne', 'sun', 'jester'];
    const neg = ['flames', 'talons', 'skull', 'ruin', 'donjon', 'euryale', 'void', 'fool', 'rogue'];
    if (pos.includes(c.id)) return 'from-emerald-950/50 border-emerald-800/50';
    if (neg.includes(c.id)) return 'from-rose-950/50 border-rose-800/50';
    return 'from-amber-950/50 border-amber-800/50';
  };

  const drawnCount = deck.main.filter(c => c.drawn).length;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-violet-600/20 to-purple-600/20 border border-violet-500/30 mb-4">
          <Crown size={40} className="text-violet-400" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Deck of Many Things</h2>
        <p className="text-slate-400 text-sm mt-1">Keeper of Fate • Last of the Monks of Destiny</p>
        <div className="mt-3"><Badge color="violet">{22 - drawnCount} / 22 Kart Destede</Badge></div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-amber-400 mb-4 flex items-center gap-2"><Sparkles size={18} /> Ana Deste (22 Kart)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {deck.main.map(card => {
            const Icon = icons[card.id] || CircleDot;
            return (
              <div key={card.id} onClick={() => setSel({...card, type: 'main'})} className={`cursor-pointer bg-gradient-to-br ${getColor(card)} to-slate-900/50 border rounded-xl p-4 transition-all hover:scale-105 hover:shadow-lg hover:shadow-violet-500/10`}>
                <div className="text-center">
                  <Icon size={24} className={`mx-auto mb-2 ${card.drawn ? 'text-slate-500' : 'text-amber-400'}`} />
                  <h4 className={`font-medium text-sm ${card.drawn ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{card.name}</h4>
                  {card.drawn && card.by && <p className="text-xs text-slate-500 mt-1">{card.by}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <button onClick={() => setShowForbidden(!showForbidden)} className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-rose-950/30 to-slate-900/30 border border-rose-800/30 rounded-xl hover:border-rose-700/50">
          <div className="flex items-center gap-3">
            <Skull size={24} className="text-rose-400" />
            <div className="text-left">
              <h3 className="font-semibold text-rose-400">Yasak Kartlar (8 Kart)</h3>
              <p className="text-xs text-slate-500">Hiç kimse bu kartları çekmedi... henüz.</p>
            </div>
          </div>
          {showForbidden ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {showForbidden && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {deck.forbidden.map(card => {
              const Icon = icons[card.id] || Skull;
              return (
                <div key={card.id} onClick={() => setSel({...card, type: 'forbidden'})} className={`cursor-pointer bg-gradient-to-br ${getColor(card, true)} to-slate-900/50 border rounded-xl p-4 transition-all hover:scale-105 hover:shadow-lg hover:shadow-rose-500/10`}>
                  <div className="text-center">
                    <Icon size={24} className="mx-auto mb-2 text-rose-400" />
                    <h4 className="font-medium text-sm text-rose-300">{card.name}</h4>
                    {card.drawn && card.by && <p className="text-xs text-slate-500 mt-1">{card.by}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {sel && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSel(null)}>
          <Card className="max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className={`text-xl font-bold ${sel.type === 'forbidden' ? 'text-rose-400' : 'text-amber-400'}`}>{sel.name}</h3>
                <Badge color={sel.type === 'forbidden' ? 'rose' : 'amber'}>{sel.type === 'forbidden' ? 'Yasak Kart' : 'Ana Deste'}</Badge>
              </div>
              <button onClick={() => setSel(null)} className="p-1 hover:bg-slate-800 rounded"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div><label className="text-xs text-slate-400 block mb-1">Etki</label><div className="bg-slate-800/30 rounded-lg p-3 text-slate-300">{sel.eff}</div></div>
              {sel.cost && <div><label className="text-xs text-rose-400 block mb-1">Bedel</label><div className="bg-rose-950/30 border border-rose-800/30 rounded-lg p-3 text-rose-300">{sel.cost}</div></div>}
              <div className="flex items-center gap-3">
                <label className="text-sm text-slate-400">Çekildi mi?</label>
                <button onClick={() => { 
                  if (sel.type === 'main') updateMain(sel.id, {drawn: !sel.drawn}); 
                  else updateForbidden(sel.id, {drawn: !sel.drawn}); 
                  setSel({...sel, drawn: !sel.drawn}); 
                }} className={`w-6 h-6 rounded border-2 flex items-center justify-center ${sel.drawn ? 'bg-violet-500 border-violet-500' : 'border-slate-600'}`}>
                  {sel.drawn && <Check size={14} />}
                </button>
              </div>
              <Input label="Kim Çekti?" value={sel.by} onChange={e => { 
                if (sel.type === 'main') updateMain(sel.id, {by: e.target.value}); 
                else updateForbidden(sel.id, {by: e.target.value}); 
                setSel({...sel, by: e.target.value}); 
              }} placeholder="İsim..." />
              <Input label="Ne Zaman?" value={sel.date} onChange={e => { 
                if (sel.type === 'main') updateMain(sel.id, {date: e.target.value}); 
                else updateForbidden(sel.id, {date: e.target.value}); 
                setSel({...sel, date: e.target.value}); 
              }} placeholder="Session #, tarih..." />
              <TextArea label="Notlar" value={sel.notes} onChange={e => { 
                if (sel.type === 'main') updateMain(sel.id, {notes: e.target.value}); 
                else updateForbidden(sel.id, {notes: e.target.value}); 
                setSel({...sel, notes: e.target.value}); 
              }} placeholder="Bu kart hakkında notlar..." rows={3} />
            </div>
            <div className="flex justify-end mt-4"><button onClick={() => setSel(null)} className="px-4 py-2 bg-violet-600 rounded-lg">Kapat</button></div>
          </Card>
        </div>
      )}
    </div>
  );
};
