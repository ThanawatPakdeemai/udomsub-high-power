import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Facebook,
  FileText,
  HardHat,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';

const images = {
  transformer: '/images/753150556_1059949130311286_3957103790300_acf8f0.jpg.jpeg',
  campaign: '/images/769131205_1077484578557741_4639746175414_1b9c5c.jpg.jpeg',
  fieldTeam: '/images/802653122_1103483175957881_5797540302060_147379.jpg.jpeg',
  logo: '/images/udomsub_high_power_logo_8e7d26.png',
  award: '/images/863817204_1147921308180734_4200907944641_2984e7.jpg.jpeg',
};

const navItems = [
  { label: 'หน้าหลัก', href: '#home' },
  { label: 'บริการของเรา', href: '#services' },
  { label: 'ผลงานของเรา', href: '#portfolio' },
  { label: 'เกี่ยวกับเรา', href: '#about' },
];

const services = [
  {
    number: '01',
    icon: Zap,
    title: 'ระบบไฟฟ้าแรงสูง–แรงต่ำ',
    description: 'ก่อสร้างและติดตั้งระบบไฟฟ้า ปักเสา พาดสาย และขยายเขตไฟฟ้า โดยทีมช่างที่เข้าใจหน้างานจริง',
    tags: ['ปักเสาและพาดสาย', 'ขยายเขตไฟฟ้า', 'ระบบจำหน่ายไฟฟ้า'],
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'หม้อแปลงไฟฟ้า',
    description: 'จำหน่าย ติดตั้ง บำรุงรักษา และซ่อมแซมหม้อแปลงไฟฟ้า เพื่อให้ระบบทำงานได้เต็มประสิทธิภาพ',
    tags: ['ตรวจเช็กตามรอบ', 'ซ่อมบำรุง', 'ติดตั้งหม้อแปลง'],
  },
  {
    number: '03',
    icon: FileText,
    title: 'ตู้ MDB & ขอใช้ไฟฟ้า',
    description: 'ประกอบตู้ MDB พร้อมดูแลเอกสารและยื่นเรื่องขอใช้ไฟฟ้า หรือขยายเขตกับหน่วยงานที่เกี่ยวข้อง',
    tags: ['ประกอบตู้ MDB', 'ยื่นขอใช้ไฟฟ้า', 'เอกสารครบจบในที่เดียว'],
  },
];

const projects = [
  {
    image: images.transformer,
    label: 'Transformer service',
    title: 'ติดตั้งหม้อแปลงไฟฟ้า 1,000 kVA',
    description: 'งานติดตั้งชุดหม้อแปลงพร้อมระบบป้องกันบนเสาไฟฟ้า',
  },
  {
    image: images.fieldTeam,
    label: 'Field installation',
    title: 'งานก่อสร้างระบบจำหน่ายไฟฟ้า',
    description: 'เตรียมพื้นที่ เดินสาย และติดตั้งอุปกรณ์หน้างานอย่างเป็นระบบ',
  },
  {
    image: images.campaign,
    label: 'Maintenance team',
    title: 'บำรุงรักษาหม้อแปลงเชิงป้องกัน',
    description: 'ทีมบริการพร้อมดูแลความต่อเนื่องและความปลอดภัยของระบบ',
  },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#10233f]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#071a35]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg shadow-black/10">
              <img src={images.logo} alt="Udomsub High Power" className="h-full w-full object-contain" />
            </span>
            <span className="leading-none">
              <span className="block text-[17px] font-extrabold tracking-[0.16em] text-white">UDOMSUB</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.32em] text-[#ff8c36]">HIGH POWER</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#f77b23] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-950/20 transition-all hover:-translate-y-0.5 hover:bg-[#ff8d35] lg:flex">
            <Phone size={16} />
            ปรึกษางานกับเรา
          </a>

          <button type="button" aria-label={isMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'} onClick={() => setIsMenuOpen((open) => !open)} className="rounded-lg p-2 text-white lg:hidden">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <nav className="border-t border-white/10 bg-[#071a35] px-5 py-4 lg:hidden">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="block border-b border-white/10 py-4 text-sm font-medium text-slate-200 last:border-0">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={closeMenu} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#f77b23] px-5 py-3 text-sm font-bold text-white">
              <Phone size={16} /> ปรึกษางานกับเรา
            </a>
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate min-h-[720px] bg-[#071a35] pt-[76px]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_25%,rgba(24,104,224,0.34),transparent_34%),linear-gradient(115deg,#071a35_25%,#0d2d58_66%,#103c70)]" />
          <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.13)_1px,transparent_1px)] [background-size:72px_72px]" />
          <div className="absolute -right-32 top-20 -z-10 h-[420px] w-[420px] rounded-full border border-blue-300/15 sm:h-[600px] sm:w-[600px]" />
          <div className="absolute -right-20 top-40 -z-10 h-[280px] w-[280px] rounded-full border border-orange-300/15 sm:h-[420px] sm:w-[420px]" />

          <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-24">
            <div className="max-w-[620px]">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-200/10 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-blue-100">
                <span className="h-2 w-2 rounded-full bg-[#ff8c36] shadow-[0_0_0_5px_rgba(255,140,54,.13)]" />
                POWERING PHUKET, BUILT ON TRUST
              </div>
              <h1 className="max-w-[670px] text-4xl font-black leading-[1.12] tracking-[-0.04em] text-white sm:text-5xl lg:text-[66px]">
                ระบบไฟฟ้าที่ดี
                <span className="block text-[#ff8c36]">เริ่มจากความไว้ใจ</span>
              </h1>
              <p className="mt-7 max-w-[540px] text-base leading-8 text-slate-300 sm:text-lg">
                อุดมทรัพย์ ไฮ พาวเวอร์ ดูแลงานระบบไฟฟ้าแรงสูง–แรงต่ำ หม้อแปลง และอุปกรณ์ไฟฟ้าแบบครบวงจรในภูเก็ต พร้อมทีมช่างที่อยู่เคียงข้างคุณตั้งแต่สำรวจหน้างานจนส่งมอบ
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f77b23] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-orange-950/25 transition-all hover:-translate-y-1 hover:bg-[#ff8d35]">
                  ขอคำปรึกษาหน้างาน
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#portfolio" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-6 py-4 text-sm font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10">
                  ดูผลงานที่ผ่านมา
                  <ArrowDownRight size={17} />
                </a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-sm text-slate-300">
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#ff8c36]" /> ทีมช่างมืออาชีพ</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#ff8c36]" /> งานปลอดภัย ได้มาตรฐาน</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
              <div className="absolute -inset-4 rounded-[32px] border border-blue-200/15" />
              <div className="relative aspect-[0.88] overflow-hidden rounded-[26px] border border-white/20 bg-slate-800 shadow-2xl shadow-black/30 sm:aspect-[1.05] lg:aspect-[0.94]">
                <img src={images.transformer} alt="หม้อแปลงไฟฟ้าบนเสา" className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a35]/85 via-transparent to-[#071a35]/10" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffac70]">On-site excellence</p>
                    <p className="mt-2 text-lg font-bold text-white sm:text-2xl">ดูแลทุกจุดเชื่อมต่อ</p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-3 py-3 text-right backdrop-blur-md sm:px-4">
                    <p className="text-2xl font-black text-white">24/7</p>
                    <p className="text-[10px] text-slate-300">พร้อมให้คำปรึกษา</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-7 -left-3 hidden w-[210px] rounded-2xl border border-white/30 bg-white p-4 shadow-xl shadow-black/20 sm:block lg:-left-12">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#1468d5]"><Award size={20} /></div>
                  <div><p className="text-xs font-bold text-[#10233f]">ประสบการณ์หน้างาน</p><p className="mt-1 text-[11px] text-slate-500">ใส่ใจทุกรายละเอียด</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-10 -mt-1 border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-slate-200 px-5 py-7 sm:px-8 lg:grid-cols-4 lg:px-10">
            {[
              ['01', 'สำรวจหน้างาน', 'วางแผนตามพื้นที่จริง'],
              ['02', 'ออกแบบระบบ', 'คำนึงถึงความปลอดภัย'],
              ['03', 'ติดตั้งครบวงจร', 'ทีมช่างดูแลทุกขั้นตอน'],
              ['04', 'ดูแลหลังส่งมอบ', 'พร้อมให้คำปรึกษาเสมอ'],
            ].map(([number, title, description], index) => (
              <div key={number} className={`px-4 first:pl-0 ${index > 1 ? 'mt-6 border-t border-slate-200 pt-6 lg:mt-0 lg:border-t-0 lg:pt-0 lg:pl-8' : ''} lg:pl-8`}>
                <span className="text-xs font-black tracking-[0.18em] text-[#f77b23]">{number}</span>
                <p className="mt-2 text-sm font-bold text-[#10233f]">{title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="bg-[#f7f9fc] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-4 flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1769d5]"><span className="h-px w-8 bg-[#f77b23]" /> OUR SERVICES</p>
                <h2 className="max-w-[600px] text-3xl font-black leading-tight tracking-[-0.03em] text-[#10233f] sm:text-5xl">ครบทุกเรื่องไฟฟ้า<br /><span className="text-[#f77b23]">จบในที่เดียว</span></h2>
              </div>
              <p className="max-w-[410px] text-sm leading-7 text-slate-500">ตั้งแต่ระบบไฟฟ้าหน้างาน หม้อแปลง ไปจนถึงงานเอกสาร เราช่วยให้โครงการของคุณเดินหน้าได้อย่างมั่นใจ</p>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.number} className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-8">
                    <span className="absolute right-7 top-6 text-5xl font-black tracking-[-0.08em] text-slate-100 transition-colors group-hover:text-blue-50">{service.number}</span>
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf3ff] text-[#1468d5] transition-colors group-hover:bg-[#1769d5] group-hover:text-white"><Icon size={27} strokeWidth={1.8} /></div>
                    <h3 className="relative mt-8 text-xl font-black text-[#10233f]">{service.title}</h3>
                    <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-500">{service.description}</p>
                    <div className="mt-7 border-t border-slate-100 pt-5">
                      {service.tags.map((tag) => <div key={tag} className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-600 last:mb-0"><CheckCircle2 size={15} className="text-[#f77b23]" />{tag}</div>)}
                    </div>
                    <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#1769d5] transition-colors hover:text-[#f77b23]">คุยรายละเอียดงาน <ArrowRight size={16} /></a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="portfolio" className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-4 flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1769d5]"><span className="h-px w-8 bg-[#f77b23]" /> SELECTED WORKS</p>
                <h2 className="text-3xl font-black tracking-[-0.03em] text-[#10233f] sm:text-5xl">ผลงานที่เรา<br /><span className="text-[#1769d5]">ภูมิใจดูแล</span></h2>
              </div>
              <p className="max-w-[350px] text-sm leading-7 text-slate-500">ภาพจริงจากหน้างาน สะท้อนความตั้งใจในทุกขั้นตอนของทีมอุดมทรัพย์ ไฮ พาวเวอร์</p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-12">
              {projects.map((project, index) => (
                <button type="button" key={project.title} onClick={() => setSelectedProject(project)} className={`group relative overflow-hidden rounded-[24px] text-left ${index === 0 ? 'md:col-span-7 md:row-span-2' : 'md:col-span-5'}`}>
                  <div className={`${index === 0 ? 'aspect-[1.08] md:h-full' : 'aspect-[1.65]'} overflow-hidden bg-slate-200`}>
                    <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a35]/90 via-[#071a35]/10 to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffad73]">{project.label}</p>
                    <h3 className="mt-2 text-lg font-black text-white sm:text-xl">{project.title}</h3>
                    <p className="mt-1 text-xs text-slate-300">{project.description}</p>
                  </div>
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white opacity-0 backdrop-blur transition-all group-hover:opacity-100"><ArrowUpRightIcon /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-[#f7f9fc] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -left-5 -top-5 h-full w-full rounded-[28px] border-2 border-[#f77b23]/20" />
              <div className="relative overflow-hidden rounded-[28px] bg-slate-200 shadow-xl"><img src={images.award} alt="ทีมงานอุดมทรัพย์ ไฮ พาวเวอร์" className="aspect-[1.12] h-full w-full object-cover" /></div>
              <div className="absolute -bottom-6 -right-3 max-w-[230px] rounded-2xl bg-[#071a35] p-5 text-white shadow-xl sm:-right-8"><Star size={19} className="fill-[#ff8c36] text-[#ff8c36]" /><p className="mt-3 text-sm font-bold leading-6">เชื่อมั่นในทีมที่พร้อมรับผิดชอบทุกหน้างาน</p><p className="mt-2 text-[10px] text-slate-400">UDOMSUB HIGH POWER</p></div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="mb-4 flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#1769d5]"><span className="h-px w-8 bg-[#f77b23]" /> WHY UDOMSUB</p>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.03em] text-[#10233f] sm:text-5xl">มากกว่างานติดตั้ง<br /><span className="text-[#f77b23]">คือความสบายใจ</span></h2>
              <p className="mt-7 text-sm leading-8 text-slate-500">เพราะระบบไฟฟ้าเป็นหัวใจของทุกอาคาร เราจึงทำงานด้วยความรอบคอบ ใส่ใจเรื่องความปลอดภัย และสื่อสารกับลูกค้าอย่างตรงไปตรงมา เพื่อให้ทุกโครงการเดินหน้าได้อย่างมั่นคง</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  [HardHat, 'ทีมช่างเข้าใจหน้างาน', 'ทำงานเป็นระบบและคำนึงถึงความปลอดภัย'],
                  [Clock3, 'บริการที่พร้อมเสมอ', 'ดูแลตั้งแต่เริ่มต้นจนหลังส่งมอบ'],
                ].map(([Icon, title, description]) => <div key={title as string} className="flex gap-3"><div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1769d5] shadow-sm"><Icon size={17} /></div><div><p className="text-sm font-bold text-[#10233f]">{title as string}</p><p className="mt-1 text-xs leading-5 text-slate-500">{description as string}</p></div></div>)}
              </div>
              <a href="#contact" className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#1769d5] hover:text-[#f77b23]">รู้จักเราเพิ่มเติม <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden bg-[#071a35] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
          <div className="absolute -right-16 top-0 h-72 w-72 rounded-full border border-blue-300/10 sm:h-[500px] sm:w-[500px]" />
          <div className="absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-[#1769d5]/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
            <div>
              <p className="mb-4 flex items-center gap-2 text-xs font-black tracking-[0.2em] text-[#ff9a54]"><span className="h-px w-8 bg-[#ff9a54]" /> LET'S CONNECT</p>
              <h2 className="max-w-[620px] text-4xl font-black leading-[1.15] tracking-[-0.04em] text-white sm:text-6xl">มีงานระบบไฟฟ้า<br /><span className="text-[#ff8c36]">ให้เราช่วยดูแลไหม?</span></h2>
              <p className="mt-6 max-w-[540px] text-sm leading-7 text-slate-300">เล่ารายละเอียดโครงการหรือส่งโลเคชันหน้างานมาให้เรา ทีมงานพร้อมให้คำแนะนำและประเมินเบื้องต้น</p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <a href="tel:0942512517" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f77b23] px-6 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#ff8d35]"><Phone size={17} /> 094 251 2517</a>
                <a href="tel:0993065445" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/10"><Phone size={17} /> 099 306 5445</a>
              </div>
            </div>
            <div className="rounded-[26px] border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-8">
              <p className="text-lg font-black text-white">ช่องทางติดต่อ</p>
              <div className="mt-7 space-y-6">
                <a href="mailto:udomsub.highpower@gmail.com" className="flex gap-4 text-slate-200 transition-colors hover:text-white"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9a54]"><Mail size={18} /></span><span><span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">Email</span><span className="mt-1 block text-sm">udomsub.highpower@gmail.com</span></span></a>
                <div className="flex gap-4 text-slate-200"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9a54]"><MapPin size={18} /></span><span><span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">Phuket office</span><span className="mt-1 block text-sm leading-6">64/66 ตำบลฉลอง อำเภอเมืองภูเก็ต<br />จังหวัดภูเก็ต</span></span></div>
                <a href="https://www.facebook.com/profile.php?id=100088886258759" target="_blank" rel="noreferrer" className="flex gap-4 text-slate-200 transition-colors hover:text-white"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9a54]"><Facebook size={18} /></span><span><span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">Facebook</span><span className="mt-1 block text-sm">Udomsub High Power</span></span></a>
              </div>
              <div className="mt-8 border-t border-white/10 pt-6"><p className="text-xs leading-6 text-slate-400">อีกหนึ่งที่อยู่สำหรับติดต่อ: 185/11 หมู่ 3 ตำบลศรีสุนทร อำเภอถลาง จังหวัดภูเก็ต</p></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#041329] px-5 py-7 text-slate-400 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>© 2024 Udomsub High Power Co., Ltd. All rights reserved.</p>
          <p className="flex items-center gap-2"><Sparkles size={13} className="text-[#ff8c36]" /> Powering every possibility</p>
        </div>
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#041329]/90 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={() => setSelectedProject(null)}>
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <button type="button" aria-label="ปิดรูปภาพ" onClick={() => setSelectedProject(null)} className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#071a35]/75 text-white backdrop-blur transition-colors hover:bg-[#f77b23]"><X size={19} /></button>
            <img src={selectedProject.image} alt={selectedProject.title} className="max-h-[68vh] w-full object-cover" />
            <div className="p-6 sm:p-8"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f77b23]">{selectedProject.label}</p><h3 className="mt-2 text-xl font-black text-[#10233f]">{selectedProject.title}</h3><p className="mt-2 text-sm text-slate-500">{selectedProject.description}</p></div>
          </div>
        </div>
      )}
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={18} className="-rotate-45" />;
}

export default App;
